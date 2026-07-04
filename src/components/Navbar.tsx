"use client";

import { useState, useEffect } from "react";
import { business } from "@/data/business";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Find Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape (a11y).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-charcoal/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3.5">
        <a href="#home" className="flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal">
          <span className="font-display text-2xl font-black tracking-wide text-cream">
            Karva<span className="text-ember">.</span>
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-[3px] text-muted">
            The Charcoal Fusion
          </span>
        </a>

        <div className="hidden gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.6px] text-muted transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-br from-ember to-ember-light px-5 py-2.5 text-xs font-semibold tracking-wide text-charcoal shadow-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          >
            Order / Call
          </a>
        </div>

        <button
          className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-cream" />
          <span className="block h-0.5 w-6 bg-cream" />
          <span className="block h-0.5 w-6 bg-cream" />
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="flex flex-col gap-5 border-t border-line bg-charcoal/98 px-5 py-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-sm uppercase tracking-wide text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block rounded-full bg-gradient-to-br from-ember to-ember-light px-5 py-3 text-sm font-semibold text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            onClick={() => setOpen(false)}
          >
            Order / Call
          </a>
        </div>
      )}
    </nav>
  );
}