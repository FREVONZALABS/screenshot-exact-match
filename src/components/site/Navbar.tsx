import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { useCurrency } from "@/lib/currency";
import { CURRENCY_LABEL, type Currency } from "@/lib/pricing";
import { NAV } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Logo, ctaStyles } from "./primitives";

function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  const options: Currency[] = ["INR", "USD"];
  return (
    <div role="group" aria-label="Currency" className="glass flex rounded-full p-1 text-xs font-semibold">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={currency === c}
          onClick={() => setCurrency(c)}
          className={cn(
            "rounded-full px-3 py-1.5 transition-colors",
            currency === c
              ? "bg-gradient-gold text-gold-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {CURRENCY_LABEL[c]}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 sm:px-6">
        <Link to="/" aria-label="Frevonza Labs home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground bg-accent/60" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <CurrencySwitcher />
          </div>
          <Link to="/contact" className={cn(ctaStyles.primary, "hidden px-5 py-2.5 md:inline-flex")}>
            Start Your Project
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="glass grid size-10 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="glass mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden">
          <nav aria-label="Mobile" className="grid gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-foreground bg-accent/60" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="rounded-xl px-4 py-3 text-base font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <CurrencySwitcher />
            <Link to="/contact" onClick={() => setOpen(false)} className={cn(ctaStyles.primary, "px-5 py-2.5")}>
              Start Your Project
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
