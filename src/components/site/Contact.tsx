import { CheckCircle2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCurrency } from "@/lib/currency";
import { leadInputSchema, type LeadInput } from "@/lib/lead-schema";
import { submitLead } from "@/lib/leads.functions";
import { BUDGETS } from "@/lib/pricing";
import { BRAND, SERVICES, mailLink, telLink, whatsappLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Section, SectionHeading, ctaStyles } from "./primitives";

type Sent = { name: string; whatsapp: string };

export function Contact({ level = 2 }: { level?: 1 | 2 }) {
  const { currency } = useCurrency();
  const submit = useServerFn(submitLead);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<Sent | null>(null);

  const mutation = useMutation({
    mutationFn: (input: LeadInput) => submit({ data: input }),
    onSuccess: (result, input) => {
      if (!result.ok) {
        setError("We couldn't save your inquiry. Please try again, or message us on WhatsApp.");
        return;
      }
      setSent({
        name: input.name,
        whatsapp: whatsappLink(`Hi Frevonza Labs, I'm ${input.name}. I just sent a project inquiry for ${input.service}.`),
      });
    },
    onError: () => setError("We couldn't save your inquiry. Please try again, or message us on WhatsApp."),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const data = new FormData(e.currentTarget);
    const parsed = leadInputSchema.safeParse({
      name: String(data.get("name") ?? ""),
      contact_info: String(data.get("contact") ?? ""),
      service,
      budget,
      details: String(data.get("details") ?? ""),
      trap: String(data.get("company") ?? ""),
    });
    if (!parsed.success) {
      setError("Please fill in every field so we can prepare an accurate quote.");
      return;
    }
    setError("");
    mutation.mutate(parsed.data);
  };

  return (
    <Section id="contact">
      <div className="aurora top-10 right-0 size-[420px] bg-primary/20" aria-hidden="true" />
      <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            level={level}
            align="left"
            eyebrow="Contact"
            title={
              <>
                Ready To Build Your <span className="text-gradient-gold">Premium Website?</span>
              </>
            }
            description="Tell us about your project and get a clear plan, timeline and quote. Prefer to talk? Reach us directly."
          />
          <div className="mt-9 grid gap-3">
            <a
              href={whatsappLink("Hi Frevonza Labs, I'd like to discuss a website project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glow-card flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-success/15 text-success">
                <MessageCircle className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Chat on WhatsApp</span>
                <span className="block text-sm text-muted-foreground">{BRAND.phoneDisplay}</span>
              </span>
            </a>
            <a href={telLink} className="glass glow-card flex items-center gap-4 rounded-2xl p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                <Phone className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Call us</span>
                <span className="block text-sm text-muted-foreground">{BRAND.phoneDisplay}</span>
              </span>
            </a>
            <a href={mailLink("Website project inquiry")} className="glass glow-card flex items-center gap-4 rounded-2xl p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Email</span>
                <span className="block truncate text-sm text-muted-foreground">{BRAND.email}</span>
              </span>
            </a>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 sm:p-9">
          {sent ? (
            <div role="status" className="flex h-full flex-col items-start justify-center py-6">
              <CheckCircle2 className="size-12 text-success" />
              <h3 className="mt-5 text-2xl font-semibold">Inquiry Received</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Thank you, {sent.name}. Your project details have been saved and our team will get back to
                you using the contact you shared.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={sent.whatsapp} target="_blank" rel="noopener noreferrer" className={ctaStyles.ghost}>
                  <MessageCircle className="size-4" /> Also message us on WhatsApp
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSent(null);
                  setService("");
                  setBudget("");
                }}
                className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5">
              <h3 className="text-xl font-semibold">Project Inquiry</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="inq-name">Name</Label>
                  <Input id="inq-name" name="name" maxLength={100} autoComplete="name" placeholder="Your full name" className="h-11 bg-background/60" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="inq-contact">Email / WhatsApp</Label>
                  <Input id="inq-contact" name="contact" maxLength={150} placeholder="you@company.com or +91…" className="h-11 bg-background/60" />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="inq-service">Service</Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger id="inq-service" className="h-11 bg-background/60">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s.title} value={s.title}>
                          {s.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="inq-budget">Budget</Label>
                  <Select value={budget} onValueChange={setBudget}>
                    <SelectTrigger id="inq-budget" className="h-11 bg-background/60">
                      <SelectValue placeholder="Select a range" />
                    </SelectTrigger>
                    <SelectContent>
                      {[...BUDGETS[currency], ...(budget && !BUDGETS[currency].includes(budget) ? [budget] : [])].map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="inq-details">Project Details</Label>
                <Textarea
                  id="inq-details"
                  name="details"
                  maxLength={1500}
                  rows={5}
                  placeholder="What does your business do, and what should the website achieve?"
                  className="bg-background/60"
                />
              </div>
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="inq-company">Company website</label>
                <input id="inq-company" name="company" tabIndex={-1} autoComplete="off" />
              </div>
              <button
                type="submit"
                disabled={mutation.isPending}
                className={cn(ctaStyles.primary, "w-full py-3.5 disabled:opacity-60")}
              >
                <Send className="size-4" /> {mutation.isPending ? "Sending…" : "Send Project Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
