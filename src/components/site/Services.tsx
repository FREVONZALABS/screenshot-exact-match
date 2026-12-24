import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Check, Layers, ShoppingCart, Sparkles, Target, UserRound } from "lucide-react";

import { SERVICES } from "@/lib/site-data";

import { GlowCard, Section, SectionHeading } from "./primitives";

const icons = {
  building: Building2,
  cart: ShoppingCart,
  layers: Layers,
  target: Target,
  user: UserRound,
  sparkles: Sparkles,
};

export function Services({ level = 2 }: { level?: 1 | 2 }) {
  return (
    <Section id="services">
      <SectionHeading
        level={level}
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-gradient-blue">launch and scale online</span>
          </>
        }
        description="From a five-page business site to a full SaaS platform, every build gets the same obsessive design and engineering."
      />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <GlowCard key={s.title} className="flex flex-col p-7">
              <div className="relative flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-primary-glow ring-1 ring-primary/30">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              <ul className="relative mt-5 grid gap-2.5 text-sm">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="relative mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-glow transition-colors hover:text-gold"
              >
                Get a quote <ArrowUpRight className="size-4" />
              </Link>
            </GlowCard>
          );
        })}
      </div>
    </Section>
  );
}
