import { createHash, timingSafeEqual } from "node:crypto";

import { getRequestHeader, useSession } from "@tanstack/react-start/server";

type AdminSession = { passwordHash?: string };

export const MIN_ADMIN_PASSWORD_LENGTH = 12;

// Built per call: env is injected per request. The preview is an iframe, which drops Lax
// cookies; Safari also drops None cookies unless they are partitioned.
function sessionConfig() {
  return {
    password: process.env["SESSION_SECRET"]!,
    name: "frevonza-admin",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "none" as const, partitioned: true, path: "/" },
  };
}

function sha256(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Null keeps the dashboard locked: the password is missing or too short to resist guessing. */
function adminPasswordHash() {
  const password = process.env["ADMIN_PASSWORD"];
  return password && password.length >= MIN_ADMIN_PASSWORD_LENGTH ? sha256(password) : null;
}

export function adminConfigured() {
  return adminPasswordHash() !== null && Boolean(process.env["SESSION_SECRET"]);
}

/** The session holds a hash of the password, so changing the password signs everyone out. */
export async function isAdmin() {
  const expected = adminPasswordHash();
  if (!expected || !process.env["SESSION_SECRET"]) return false;
  const session = await useSession<AdminSession>(sessionConfig());
  return session.data.passwordHash === expected.toString("hex");
}

export type LoginResult = { ok: true } | { ok: false; message: string };

export async function signInAdmin(typed: string): Promise<LoginResult> {
  const expected = adminPasswordHash();
  if (!expected || !process.env["SESSION_SECRET"]) {
    return { ok: false, message: "The admin password has not been set yet, or is shorter than 12 characters." };
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const address = getRequestHeader("cf-connecting-ip") ?? "none";
  const perAddress = `shared:admin:${address}`;
  const overall = "shared:admin";
  const tooMany = { ok: false as const, message: "Too many attempts. Please wait a few minutes and try again." };

  const first = await supabaseAdmin.rpc("take_sign_in_attempt", {
    _key: perAddress,
    _limit: 30,
    _window: "15 minutes",
  });
  if (first.error || first.data !== true) return tooMany;
  const second = await supabaseAdmin.rpc("take_sign_in_attempt", {
    _key: overall,
    _limit: 3000,
    _window: "1 hour",
  });
  if (second.error || second.data !== true) return tooMany;

  // Hashes are compared: timingSafeEqual needs equal lengths, and raw length would leak.
  if (!timingSafeEqual(sha256(typed), expected)) {
    return { ok: false, message: "Incorrect password." };
  }

  await supabaseAdmin.from("sign_in_attempts").delete().eq("key", perAddress);
  await supabaseAdmin.rpc("return_sign_in_attempt", { _key: overall });

  const session = await useSession<AdminSession>(sessionConfig());
  await session.update({ passwordHash: expected.toString("hex") });
  return { ok: true };
}

export async function signOutAdmin() {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
}
