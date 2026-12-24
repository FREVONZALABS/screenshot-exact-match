import { CheckCircle2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCurrency } from "@/lib/currency";
import { BUDGETS } from "@/lib/pricing";
import { BRAND, SERVICES, mailLink, telLink, whatsappLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Section, SectionHeading, ctaStyles } from "./primitives";

type Sent = { name: string; whatsapp: string; email: string };

export function Contact({ level = 2 }: { level?: 1 | 2 }) {
  const { currency } = useCurrency();
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<Sent | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim().slice(0, 100);
    const contact = String(data.get("contact") ?? "").trim().slice(0, 150);
    const details = String(data.get("details") ?? "").trim().slice(0, 1500);
    if (!name || !contact || !service || !budget || !details) {
      setError("Please fill in every field so we can prepare an accurate quote.");
      return;
    }
    setError("");
    const message = [
      "New project inquiry — Frevonza Labs",
      `Name: ${name}`,
      `Email / WhatsApp: ${contact}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Project details: ${details}`,
    ].join("\n");
    const links = {
      name,
      whatsapp: whatsappLink(message),
      email: mailLink(`Project inquiry from ${name}`, message),
    };
    setSent(links);
    window.open(links.whatsapp, "_blank", "noopener,noreferrer");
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
              <h3 className="mt-5 text-2xl font-semibold">Thanks, {sent.name}. Your inquiry is ready.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                WhatsApp has opened with your project details filled in. Press send there to deliver it to
                our team. If it didn't open, use one of the buttons below.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={sent.whatsapp} target="_blank" rel="noopener noreferrer" className={ctaStyles.primary}>
                  <MessageCircle className="size-4" /> Open WhatsApp
                </a>
                <a href={sent.email} className={ctaStyles.ghost}>
                  <Mail className="size-4" /> Send by email instead
                </a>
              </div>
              <button
                type="button"
                onClick={() => setSent(null)}
                className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Edit my inquiry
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
              <button type="submit" className={cn(ctaStyles.primary, "w-full py-3.5")}>
                <Send className="size-4" /> Send Project Inquiry
              </button>
              <p className="text-xs text-muted-foreground">
                Your inquiry is sent through WhatsApp from your own number. This site doesn't store it yet.
              </p>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
