import { Link } from "@tanstack/react-router";
import { Check, ExternalLink, Eye } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { WORK, WORK_FILTERS, type WorkFilter, type WorkItem } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { GlowCard, Section, SectionHeading, ctaStyles } from "./primitives";

export function Work({ level = 2 }: { level?: 1 | 2 }) {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [active, setActive] = useState<WorkItem | null>(null);
  const items = filter === "All" ? WORK : WORK.filter((w) => w.category === filter);

  return (
    <Section id="work" className="bg-surface/40">
      <SectionHeading
        level={level}
        eyebrow="Live Work"
        title={
          <>
            Your business website can <span className="text-gradient-gold">look like this.</span>
          </>
        }
        description="Explore a live project and design concepts across industries. Open any card for a closer look."
      />

      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap justify-center gap-2">
        {WORK_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-all",
              filter === f
                ? "bg-gradient-primary shadow-glow border-transparent text-primary-foreground"
                : "glass text-muted-foreground hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((w) => (
          <GlowCard key={w.id} className="group flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={w.image}
                alt={`${w.name} website design`}
                loading="lazy"
                width={1536}
                height={960}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
              <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium">
                {w.category}
              </span>
              <span
                className={cn(
                  "absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold",
                  w.status === "Live project" ? "bg-gradient-gold text-gold-foreground" : "glass text-muted-foreground",
                )}
              >
                {w.status}
              </span>
            </div>
            <div className="relative flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold">{w.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActive(w)}
                  className={cn(ctaStyles.ghost, "px-4 py-2 text-xs")}
                >
                  <Eye className="size-3.5" /> Quick preview
                </button>
                {w.liveUrl ? (
                  <a
                    href={w.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(ctaStyles.primary, "px-4 py-2 text-xs")}
                  >
                    Live Preview <ExternalLink className="size-3.5" />
                  </a>
                ) : null}
              </div>
            </div>
          </GlowCard>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border bg-card p-0">
          {active ? (
            <>
              <div className="border-b bg-surface px-4 py-3">
                <div className="flex items-center gap-1.5 pr-8">
                  <span className="size-2.5 rounded-full bg-destructive/70" />
                  <span className="size-2.5 rounded-full bg-gold/80" />
                  <span className="size-2.5 rounded-full bg-success/80" />
                  <span className="ml-3 h-6 flex-1 truncate rounded-full bg-muted px-3 text-xs leading-6 text-muted-foreground">
                    {active.status === "Live project" ? "Live project preview" : "Design concept preview"}
                  </span>
                </div>
              </div>
              <img src={active.image} alt={`${active.name} website design`} width={1536} height={960} className="w-full" />
              <div className="p-6 sm:p-8">
                <DialogHeader className="text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                    {active.category} · {active.status}
                  </p>
                  <DialogTitle className="font-display text-2xl">{active.name}</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed">{active.description}</DialogDescription>
                </DialogHeader>
                <ul className="mt-5 grid gap-2.5 text-sm sm:grid-cols-3">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  {active.liveUrl ? (
                    <a href={active.liveUrl} target="_blank" rel="noopener noreferrer" className={ctaStyles.primary}>
                      Live Preview <ExternalLink className="size-4" />
                    </a>
                  ) : null}
                  <Link to="/contact" onClick={() => setActive(null)} className={active.liveUrl ? ctaStyles.ghost : ctaStyles.primary}>
                    Build something like this
                  </Link>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
