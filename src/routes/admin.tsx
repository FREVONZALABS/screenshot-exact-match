import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Inbox, Lock, LogOut, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { ctaStyles } from "@/components/site/primitives";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/lib/lead-schema";
import { adminLogin, adminLogout, deleteLead, getAdminDashboard, updateLeadStatus } from "@/lib/leads.functions";
import { cn } from "@/lib/utils";

const dashboardQuery = queryOptions({
  queryKey: ["admin-dashboard"],
  queryFn: () => getAdminDashboard(),
});

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin | Frevonza Labs" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(dashboardQuery),
  component: AdminPage,
  errorComponent: AdminError,
  notFoundComponent: () => <p className="px-5 pt-40 text-center">Page not found.</p>,
});

function AdminError({ error }: ErrorComponentProps) {
  return (
    <main className="px-5 pt-40 pb-24 text-center">
      <h1 className="text-2xl font-semibold">The dashboard didn't load</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."} Please refresh the page.
      </p>
    </main>
  );
}

function AdminPage() {
  const { data } = useSuspenseQuery(dashboardQuery);
  return (
    <main className="min-h-screen px-5 pt-32 pb-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {data.authorized ? <Dashboard leads={data.leads} total={data.total} /> : <Login configured={data.configured} />}
      </div>
    </main>
  );
}

function Login({ configured }: { configured: boolean }) {
  const queryClient = useQueryClient();
  const login = useServerFn(adminLogin);
  const [error, setError] = useState("");
  const mutation = useMutation({
    mutationFn: (password: string) => login({ data: { password } }),
    onSuccess: async (result) => {
      if (result.ok) await queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      else setError(result.message);
    },
    onError: () => setError("Could not sign in. Please try again."),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    if (!password) return;
    setError("");
    mutation.mutate(password);
  };

  return (
    <div className="glass mx-auto max-w-md rounded-3xl p-8">
      <span className="bg-gradient-primary shadow-glow grid size-12 place-items-center rounded-xl text-primary-foreground">
        <Lock className="size-5" />
      </span>
      <h1 className="mt-6 text-2xl font-semibold">Admin dashboard</h1>
      <p className="mt-2 text-sm text-muted-foreground">Enter the admin password to view client leads.</p>
      {!configured ? (
        <p role="alert" className="mt-4 rounded-xl border border-gold/40 bg-gold/10 p-3 text-sm text-gold">
          The admin password hasn't been set yet. It must be at least 12 characters.
        </p>
      ) : null}
      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="admin-password">Password</Label>
          <Input
            id="admin-password"
            name="password"
            type="password"
            maxLength={200}
            autoComplete="current-password"
            className="h-11 bg-background/60"
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <button type="submit" disabled={mutation.isPending} className={cn(ctaStyles.primary, "w-full disabled:opacity-60")}>
          {mutation.isPending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

const statusStyles: Record<string, string> = {
  New: "bg-primary/15 text-primary-glow ring-primary/40",
  Contacted: "bg-gold/15 text-gold ring-gold/40",
  Closed: "bg-success/15 text-success ring-success/40",
};

function Dashboard({ leads, total }: { leads: Lead[]; total: number }) {
  const queryClient = useQueryClient();
  const logout = useServerFn(adminLogout);
  const setStatus = useServerFn(updateLeadStatus);
  const remove = useServerFn(deleteLead);
  const [filter, setFilter] = useState<LeadStatus | "All">("All");
  const [toDelete, setToDelete] = useState<Lead | null>(null);
  const [error, setError] = useState("");

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
  const onError = () => setError("That change didn't save. Please try again.");

  const logoutMutation = useMutation({ mutationFn: () => logout(), onSuccess: refresh });
  const statusMutation = useMutation({
    mutationFn: (input: { id: string; status: LeadStatus }) => setStatus({ data: input }),
    onSuccess: refresh,
    onError,
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: refresh,
    onError,
  });

  const shown = filter === "All" ? leads : leads.filter((l) => l.status === filter);
  const count = (s: LeadStatus) => leads.filter((l) => l.status === s).length;

  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">Admin</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Client leads</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {total} {total === 1 ? "inquiry" : "inquiries"} received
            {total > leads.length ? `, showing the newest ${leads.length}` : ""}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          className={cn(ctaStyles.ghost, "px-4 py-2")}
        >
          <LogOut className="size-4" /> Sign out
        </button>
      </div>

      <div role="group" aria-label="Filter leads" className="mt-8 flex flex-wrap gap-2">
        {(["All", ...LEAD_STATUSES] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === s
                ? "bg-gradient-primary border-transparent text-primary-foreground"
                : "glass text-muted-foreground hover:text-foreground",
            )}
          >
            {s} ({s === "All" ? leads.length : count(s)})
          </button>
        ))}
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      {shown.length === 0 ? (
        <div className="glass mt-8 rounded-3xl p-12 text-center">
          <Inbox className="mx-auto size-10 text-muted-foreground" />
          <p className="mt-4 font-semibold">No leads here yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            New Project Inquiry submissions appear here, newest first.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {shown.map((lead) => (
            <li key={lead.id} className="glass rounded-2xl p-5 sm:p-6" data-testid="lead-card">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-semibold">{lead.name}</h2>
                  <p className="mt-0.5 text-sm break-words text-primary-glow">{lead.contact_info}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1",
                    statusStyles[lead.status] ?? "bg-muted text-muted-foreground ring-border",
                  )}
                >
                  {lead.status}
                </span>
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted-foreground">Service</dt>
                  <dd className="mt-0.5">{lead.service}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Budget</dt>
                  <dd className="mt-0.5">{lead.budget}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Received</dt>
                  <dd className="mt-0.5">
                    <time dateTime={lead.created_at} suppressHydrationWarning>
                      {new Date(lead.created_at).toLocaleString()}
                    </time>
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed break-words whitespace-pre-wrap text-muted-foreground">
                {lead.details}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
                {lead.status !== "Contacted" ? (
                  <button
                    type="button"
                    disabled={statusMutation.isPending}
                    onClick={() => statusMutation.mutate({ id: lead.id, status: "Contacted" })}
                    className={cn(ctaStyles.ghost, "px-4 py-2 text-xs")}
                  >
                    Mark as Contacted
                  </button>
                ) : null}
                {lead.status !== "Closed" ? (
                  <button
                    type="button"
                    disabled={statusMutation.isPending}
                    onClick={() => statusMutation.mutate({ id: lead.id, status: "Closed" })}
                    className={cn(ctaStyles.ghost, "px-4 py-2 text-xs")}
                  >
                    Mark as Closed
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setToDelete(lead)}
                  className="ml-auto inline-flex items-center gap-2 rounded-full border border-destructive/40 px-4 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 className="size-3.5" /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <AlertDialog open={toDelete !== null} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent className="border-border bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this inquiry?</AlertDialogTitle>
            <AlertDialogDescription>
              The inquiry from {toDelete?.name} will be removed permanently. This can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (toDelete) deleteMutation.mutate(toDelete.id);
                setToDelete(null);
              }}
            >
              Delete inquiry
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
