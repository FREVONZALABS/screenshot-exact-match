import { Link } from "@tanstack/react-router";
import { Check, Crown, Minus } from "lucide-react";

import { useCurrency } from "@/lib/currency";
import { COMPARISON, CURRENCY_LABEL, PLANS, planPrice, type Currency } from "@/lib/pricing";
import { cn } from "@/lib/utils";

import { GlowCard, Section, SectionHeading, ctaStyles } from "./primitives";

export function Pricing({ level = 2 }: { level?: 1 | 2 }) {
  const { currency, setCurrency } = useCurrency();
  const options: Currency[] = ["INR", "USD"];

  return (
    <Section id="pricing" className="bg-surface/40">
      <SectionHeading
        level={level}
        eyebrow="Pricing"
        title={
          <>
            Transparent pricing, <span className="text-gradient-gold">premium results</span>
          </>
        }
        description="One-time project pricing in your currency. Pick a plan or ask for a custom quote."
      />

      <div className="mt-9 flex justify-center">
        <div role="group" aria-label="Pricing currency" className="glass flex rounded-full p-1 text-sm font-semibold">
          {options.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={currency === c}
              onClick={() => setCurrency(c)}
              className={cn(
                "rounded-full px-5 py-2 transition-colors",
                currency === c ? "bg-gradient-gold text-gold-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {CURRENCY_LABEL[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <GlowCard
            key={plan.id}
            className={cn("flex flex-col overflow-visible p-8", plan.popular && "shadow-gold border-gold/60 lg:-my-4 lg:py-12")}
          >
            {plan.popular ? (
              <span className="bg-gradient-gold absolute -top-3.5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide whitespace-nowrap text-gold-foreground uppercase">
                <Crown className="size-3.5" /> Most Popular
              </span>
            ) : null}
            <h3 className="relative font-display text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {plan.name}
            </h3>
            <p className="relative mt-5 font-display text-5xl font-bold" data-testid={`price-${plan.id}`}>
              <span className={plan.popular ? "text-gradient-gold" : undefined}>{planPrice(plan, currency)}</span>
            </p>
            <p className="relative mt-1 text-xs text-muted-foreground">one-time project fee</p>
            <p className="relative mt-4 text-sm text-muted-foreground">{plan.tagline}</p>
            <ul className="relative mt-7 grid flex-1 content-start gap-3 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className={cn("mt-0.5 size-4 shrink-0", plan.popular ? "text-gold" : "text-primary-glow")} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className={cn(plan.popular ? ctaStyles.gold : ctaStyles.ghost, "relative mt-9 w-full")}
            >
              {plan.cta}
            </Link>
          </GlowCard>
        ))}
      </div>

      <div className="glass mt-16 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Feature comparison across plans</caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="px-6 py-5 font-display text-base font-semibold">
                Compare features
              </th>
              {PLANS.map((p) => (
                <th key={p.id} scope="col" className="px-4 py-5 text-center">
                  <span className={cn("block font-display font-semibold", p.popular && "text-gold")}>{p.name}</span>
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">{planPrice(p, currency)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.feature} className="border-b last:border-0 hover:bg-accent/20">
                <th scope="row" className="px-6 py-4 font-medium">
                  {row.feature}
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="px-4 py-4 text-center text-muted-foreground">
                    {v === true ? (
                      <Check className="mx-auto size-4 text-gold" aria-label="Included" />
                    ) : v === false ? (
                      <Minus className="mx-auto size-4 opacity-40" aria-label="Not included" />
                    ) : (
                      v
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
