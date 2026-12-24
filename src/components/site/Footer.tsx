import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BRAND, NAV, SERVICES, SOCIAL_PROOF, mailLink, telLink, whatsappLink } from "@/lib/site-data";

import { Logo, ctaStyles } from "./primitives";

export function Footer() {
  return (
    <footer className="relative border-t bg-surface/60 px-5 pt-16 pb-28 sm:px-8 sm:pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="glass grid gap-6 rounded-3xl p-8 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="font-display text-2xl font-semibold text-balance sm:text-3xl">
              Let's turn your business into a <span className="text-gradient-gold">global brand.</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Now accepting new global and Indian projects.</p>
          </div>
          <Link to="/contact" className={ctaStyles.primary}>
            Start Your Project
          </Link>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A web engineering studio building ultra-modern, high-converting websites and full-stack web
              apps for businesses in India and around the world.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold">Services</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link to="/services" className="transition-colors hover:text-foreground">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-semibold">Company</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="transition-colors hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-semibold">Get in touch</p>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <li>
                <a href={mailLink("Website project inquiry")} className="inline-flex items-center gap-2.5 hover:text-foreground">
                  <Mail className="size-4 text-gold" /> {BRAND.email}
                </a>
              </li>
              <li>
                <a href={telLink} className="inline-flex items-center gap-2.5 hover:text-foreground">
                  <Phone className="size-4 text-gold" /> {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hi Frevonza Labs, I'd like to discuss a website project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-foreground"
                >
                  <MessageCircle className="size-4 text-gold" /> WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 Frevonza Labs. All rights reserved.</p>
          <p>{BRAND.domain} · Serving India &amp; clients worldwide</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hi Frevonza Labs, I'd like to discuss a website project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Frevonza Labs on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-success text-background shadow-[0_10px_40px_-8px_var(--success)] transition-transform hover:scale-110 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}

/** Rotating sample activity notices; the close button stops them. */
export function SocialProofToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (stopped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => {
        if (visible) {
          setVisible(false);
          setIndex((i) => (i + 1) % SOCIAL_PROOF.length);
        } else {
          setVisible(true);
        }
      },
      visible ? 6000 : 9000,
    );
    return () => window.clearTimeout(timer);
  }, [visible, stopped]);

  if (stopped || !visible) return null;
  return (
    <div
      role="status"
      className="glass animate-rise fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-6.5rem)] items-center gap-3 rounded-2xl py-3 pr-2 pl-4 sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <span className="animate-pulse-dot size-2 shrink-0 rounded-full bg-success" />
      <p className="min-w-0 text-xs leading-snug sm:text-sm">{SOCIAL_PROOF[index]}</p>
      <button
        type="button"
        aria-label="Stop notifications"
        onClick={() => setStopped(true)}
        className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
