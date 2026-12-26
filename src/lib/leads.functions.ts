import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { adminConfigured, isAdmin, signInAdmin, signOutAdmin } from "./admin-session.server";
import { leadIdSchema, leadInputSchema, leadStatusSchema, type Lead } from "./lead-schema";

const LEAD_COLUMNS = "id, name, contact_info, service, budget, details, status, created_at";
const MAX_LEADS = 500;

/** Public: saves one Project Inquiry and tells the owner about it. */
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadInputSchema.parse(d))
  .handler(async ({ data }) => {
    const { trap, ...lead } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({ id, ...lead });
    if (error) {
      console.error("lead insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const replyTo = z.string().email().safeParse(lead.contact_info);
    await notifyOwner(
      {
        subject: "New project inquiry on Frevonza Labs",
        text: [
          `Name: ${lead.name}`,
          `Email / WhatsApp: ${lead.contact_info}`,
          `Service: ${lead.service}`,
          `Budget: ${lead.budget}`,
          "",
          lead.details,
        ].join("\n"),
        ...(replyTo.success ? { replyTo: replyTo.data } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `lead-${id}` },
    );
    return { ok: true as const };
  });

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => signInAdmin(data.password));

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  await signOutAdmin();
  return { ok: true as const };
});

type Dashboard =
  | { authorized: false; configured: boolean }
  | { authorized: true; leads: Lead[]; total: number };

/** Leads are only ever returned after the session check. */
export const getAdminDashboard = createServerFn({ method: "GET" }).handler(async (): Promise<Dashboard> => {
  if (!(await isAdmin())) return { authorized: false, configured: adminConfigured() };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error, count } = await supabaseAdmin
    .from("leads")
    .select(LEAD_COLUMNS, { count: "exact" })
    .order("created_at", { ascending: false })
    .order("id", { ascending: true })
    .limit(MAX_LEADS);
  if (error) throw new Error("Could not load leads");
  return { authorized: true, leads: data ?? [], total: count ?? data?.length ?? 0 };
});

export const updateLeadStatus = createServerFn({ method: "POST" })
  .inputValidator((d) => leadStatusSchema.parse(d))
  .handler(async ({ data }) => {
    if (!(await isAdmin())) return { ok: false as const, reason: "unauthorized" as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").update({ status: data.status }).eq("id", data.id);
    if (error) throw new Error("Could not update the lead");
    return { ok: true as const };
  });

export const deleteLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadIdSchema.parse(d))
  .handler(async ({ data }) => {
    if (!(await isAdmin())) return { ok: false as const, reason: "unauthorized" as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").delete().eq("id", data.id);
    if (error) throw new Error("Could not delete the lead");
    return { ok: true as const };
  });
