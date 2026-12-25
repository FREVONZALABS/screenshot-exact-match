import { Link } from "@tanstack/react-router";
import { ArrowRight, Database, Gauge, Smartphone, Sparkles, TrendingUp } from "lucide-react";

import { TRUST_BADGES } from "@/lib/site-data";

import { Magnetic, ctaStyles } from "./primitives";

const badgeIcons = [Sparkles, Database, Gauge, Smartphone];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pt-36 pb-20 sm:px-8 sm:pt-44 sm:pb-28">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="aurora -top-20 left-[10%] size-[420px] bg-primary/35" aria-hidden="true" />
      <div className="aurora top-40 right-[5%] size-[360px] bg-gold/15 [animation-delay:-6s]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-rise">
          <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-foreground sm:text-sm">
            <span className="animate-pulse-dot size-2 rounded-full bg-success" />
            Accepting New Global &amp; Indian Projects
          </p>

          <h1 className="mt-7 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl md:text-6xl xl:text-7xl">
            We Build <span className="text-gradient-blue"><span className="whitespace-nowrap">Next-Gen</span> Websites</span> That Turn Businesses Into{" "}
            <span className="text-gradient-gold">Global Brands</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            Frevonza Labs engineers ultra-modern, high-converting websites and full-stack web apps
            designed to generate leads, build authority, and scale revenue.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link to="/contact" className={ctaStyles.primary}>
                Get Your Website <ArrowRight className="size-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/work" className={ctaStyles.ghost}>
                View Live Demos
              </Link>
            </Magnetic>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = badgeIcons[i] ?? Sparkles;
              return (
                <li
                  key={badge}
                  className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-muted-foreground"
                >
                  <Icon className="size-3.5 shrink-0 text-gold" />
                  <span className="min-w-0">{badge}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mx-auto hidden w-full max-w-lg lg:block" aria-hidden="true">
          <div className="glass animate-float rounded-3xl p-5">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive/70" />
              <span className="size-2.5 rounded-full bg-gold/80" />
              <span className="size-2.5 rounded-full bg-success/80" />
              <span className="ml-3 h-6 flex-1 rounded-full bg-muted px-3 text-[10px] leading-6 text-muted-foreground">
                yourbrand.com
              </span>
            </div>
            <div className="mt-5 rounded-2xl bg-surface p-6">
              <div className="h-2.5 w-20 rounded-full bg-gradient-gold" />
              <div className="mt-4 h-5 w-4/5 rounded-full bg-foreground/85" />
              <div className="mt-2.5 h-5 w-3/5 rounded-full bg-foreground/60" />
              <div className="mt-5 h-2 w-full rounded-full bg-muted" />
              <div className="mt-2 h-2 w-2/3 rounded-full bg-muted" />
              <div className="mt-6 flex gap-3">
                <div className="bg-gradient-primary shadow-glow h-9 w-28 rounded-full" />
                <div className="h-9 w-24 rounded-full border" />
              </div>
              <div className="mt-7 grid grid-cols-3 gap-3">
                {[62, 84, 100].map((h) => (
                  <div key={h} className="flex h-20 items-end rounded-xl bg-muted/60 p-2">
                    <div className="bg-gradient-primary w-full rounded-md" style={{ height: `${h}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass animate-float-slow absolute -top-8 -right-6 flex items-center gap-3 rounded-2xl px-4 py-3">
            <span className="grid size-10 place-items-center rounded-full border-2 border-success text-sm font-bold text-success">
              99
            </span>
            <div>
              <p className="text-xs text-muted-foreground">PageSpeed</p>
              <p className="text-sm font-semibold">Lightning fast</p>
            </div>
          </div>

          <div className="glass animate-float-slow absolute -bottom-8 -left-8 flex items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:-3s]">
            <span className="bg-gradient-gold grid size-10 place-items-center rounded-xl text-gold-foreground">
              <TrendingUp className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Avg conversion growth</p>
              <p className="text-gradient-gold text-lg font-bold">+240%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
