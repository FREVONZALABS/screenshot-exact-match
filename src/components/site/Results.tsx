import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { BEFORE_AFTER, GROWTH_SERIES, MONTHS, STATS } from "@/lib/site-data";

import { Counter, GlowCard, Section, SectionHeading, useInView } from "./primitives";

const W = 600;
const H = 220;

function GrowthChart() {
  const step = W / (GROWTH_SERIES.length - 1);
  const pts = GROWTH_SERIES.map((v, i) => [i * step, H - 16 - (v / 100) * (H - 40)] as const);
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;
  const last = pts.at(-1) ?? ([W, 0] as const);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Lead growth rising steadily across twelve months">
      <defs>
        <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--border)" strokeDasharray="4 6" />
      ))}
      <path d={area} fill="url(#growth-fill)" />
      <path d={line} fill="none" stroke="var(--primary-glow)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0] - 4} cy={last[1]} r="6" fill="var(--gold)" />
      <circle cx={last[0] - 4} cy={last[1]} r="12" fill="var(--gold)" opacity="0.25" />
    </svg>
  );
}

function Bars() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="relative mt-6 grid gap-6">
      {BEFORE_AFTER.map((m) => (
        <div key={m.metric}>
          <p className="text-sm font-medium">{m.metric}</p>
          <div className="mt-2.5 grid gap-2">
            {(
              [
                ["Before", m.before, m.beforePct, "bg-muted-foreground/40"],
                ["After", m.after, m.afterPct, "bg-gradient-primary"],
              ] as const
            ).map(([label, value, pct, bar]) => (
              <div key={label} className="grid grid-cols-[3.5rem_minmax(0,1fr)_3rem] items-center gap-3 text-xs">
                <span className="text-muted-foreground">{label}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <span
                    className={`block h-full rounded-full transition-[width] duration-1000 ease-out ${bar}`}
                    style={{ width: inView ? `${pct}%` : "0%" }}
                  />
                </span>
                <span className={label === "After" ? "text-right font-semibold text-gold" : "text-right text-muted-foreground"}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Results({ level = 2 }: { level?: 1 | 2 }) {
  return (
    <Section id="results">
      <div className="aurora top-1/3 left-1/2 size-[480px] -translate-x-1/2 bg-primary/15" aria-hidden="true" />
      <div className="relative">
        <SectionHeading
          level={level}
          eyebrow="Results"
          title={
            <>
              Design that shows up in <span className="text-gradient-blue">your numbers</span>
            </>
          }
          description="Beautiful is the baseline. What matters is more enquiries, faster pages and customers who stay."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s) => (
            <GlowCard key={s.label} className="p-6 text-center sm:p-8">
              <p className="text-gradient-gold relative font-display text-3xl font-bold sm:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="relative mt-3 text-xs font-medium text-muted-foreground sm:text-sm">{s.label}</p>
            </GlowCard>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <GlowCard className="p-6 sm:p-8">
            <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Leads generated after relaunch</p>
                <p className="mt-1 font-display text-2xl font-semibold">12-month growth curve</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
                <ArrowUpRight className="size-3.5" /> +240%
              </span>
            </div>
            <div className="relative mt-6">
              <GrowthChart />
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground sm:text-xs">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </GlowCard>

          <GlowCard className="p-6 sm:p-8">
            <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Typical client website</p>
                <p className="mt-1 font-display text-2xl font-semibold">Before vs After</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary-glow">
                <ArrowDownRight className="size-3.5" /> 5× faster
              </span>
            </div>
            <Bars />
          </GlowCard>
        </div>
      </div>
    </Section>
  );
}
