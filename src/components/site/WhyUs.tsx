import { Brain, Headset, Palette, Search, Smartphone, Zap } from "lucide-react";

import { JOURNEY, WHY } from "@/lib/site-data";

import { GlowCard, Section, SectionHeading } from "./primitives";

const icons = { palette: Palette, zap: Zap, search: Search, brain: Brain, phone: Smartphone, headset: Headset };

export function WhyUs() {
  return (
    <Section id="why" className="bg-surface/40">
      <SectionHeading
        eyebrow="Why Choose Frevonza Labs"
        title={
          <>
            Built like a product, <span className="text-gradient-gold">polished like a luxury brand</span>
          </>
        }
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map((w) => {
          const Icon = icons[w.icon];
          return (
            <GlowCard key={w.title} className="p-7">
              <span className="bg-gradient-primary shadow-glow relative grid size-12 place-items-center rounded-xl text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="relative mt-6 text-lg font-semibold">{w.title}</h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
            </GlowCard>
          );
        })}
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="journey">
      <SectionHeading
        eyebrow="Client Journey"
        title={
          <>
            From first call to <span className="text-gradient-blue">live launch</span> in five steps
          </>
        }
      />
      <ol className="relative mt-16 grid gap-8 lg:grid-cols-5 lg:gap-5">
        <span
          className="absolute top-0 bottom-0 left-6 w-px bg-linear-to-b from-primary via-primary/40 to-gold lg:top-6 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-px lg:w-auto lg:bg-linear-to-r"
          aria-hidden="true"
        />
        {JOURNEY.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 lg:block lg:text-center">
            <span
              className={`relative z-10 grid size-12 place-items-center rounded-full font-display text-sm font-bold lg:mx-auto ${
                i === JOURNEY.length - 1
                  ? "bg-gradient-gold shadow-gold text-gold-foreground"
                  : "bg-gradient-primary shadow-glow text-primary-foreground"
              }`}
            >
              0{i + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
