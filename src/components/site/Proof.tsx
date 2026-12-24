import { Clock, Quote, Star } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ARTICLES, FAQS, TESTIMONIALS } from "@/lib/site-data";

import { GlowCard, Section, SectionHeading } from "./primitives";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title={
          <>
            Trusted by founders in <span className="text-gradient-gold">India and worldwide</span>
          </>
        }
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <GlowCard key={t.name} className="flex flex-col p-7">
            <div className="relative flex items-center justify-between">
              <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" />
                ))}
              </div>
              <Quote className="size-7 text-primary/50" aria-hidden="true" />
            </div>
            <blockquote className="relative mt-5 flex-1 text-base leading-relaxed">“{t.quote}”</blockquote>
            <div className="relative mt-7 flex items-center gap-3 border-t pt-5">
              <span className="bg-gradient-primary grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground">
                {t.initials}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
                <p className="mt-0.5 text-xs text-gold">{t.business}</p>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

export function Insights() {
  return (
    <Section id="insights" className="bg-surface/40">
      <SectionHeading
        eyebrow="Insights"
        title={
          <>
            Ideas for building a <span className="text-gradient-blue">website that sells</span>
          </>
        }
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {ARTICLES.map((a, i) => (
          <GlowCard key={a.title} className="flex flex-col">
            <div className="relative h-36 overflow-hidden border-b" aria-hidden="true">
              <div className="bg-grid absolute inset-0 opacity-70" />
              <div
                className={`absolute -bottom-16 size-48 rounded-full blur-3xl ${
                  i === 1 ? "left-1/3 bg-gold/40" : "left-6 bg-primary/50"
                }`}
              />
              <span className="absolute right-5 bottom-3 font-display text-6xl font-bold text-foreground/10">
                0{i + 1}
              </span>
            </div>
            <article className="relative flex flex-1 flex-col p-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">{a.tag}</p>
              <h3 className="mt-3 text-xl font-semibold text-balance">{a.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
              <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="size-3.5" /> {a.read} · {a.date}
              </p>
            </article>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title={
            <>
              Questions clients ask <span className="text-gradient-gold">before we start</span>
            </>
          }
          description="Can't find your answer? Message us on WhatsApp or email and we'll reply personally."
        />
        <Accordion type="single" collapsible className="grid gap-3">
          {FAQS.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="glass rounded-2xl border px-6">
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
