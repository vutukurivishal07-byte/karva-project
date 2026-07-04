"use client";

import { useState } from "react";
import { menu } from "@/data/menu";
import SectionHeading, { Accent } from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

function ChiliIcon() {
  return (
    <svg viewBox="0 0 24 24" className="inline-block h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M20.7 4.2c-.5-.5-1.3-.5-1.8 0-.3.3-.4.8-.2 1.2-2 .1-4.5 1.4-6.7 3.5C9.3 11.4 8 14 8 16.3c0 .6.1 1.2.3 1.7-.3.4-.6.7-.9 1-2.1 2.1-4.6 2.9-5.5 2-.4-.4-.5-1-.3-1.7.1-.4-.2-.7-.6-.8-.4-.1-.7.2-.8.5-.4 1.2-.2 2.3.5 3 .6.6 1.4.9 2.3.9 1.8 0 4.2-1 6.2-3 2.4-2.4 3.5-5.4 2.9-7.4.4-.2.7-.6.7-1 .1-.4-.1-.7-.5-.8 2-1.9 3.2-4.2 3.3-6.1.4.2.9.1 1.2-.2.5-.5.5-1.3 0-1.8z" />
    </svg>
  );
}

function spicyIcon(level: 1 | 2) {
  return (
    <span className="ml-1.5 inline-flex items-center text-ember">
      {Array.from({ length: level }).map((_, i) => (
        <ChiliIcon key={i} />
      ))}
    </span>
  );
}

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="bg-charcoal-100 py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Straight Off The Flame"
            title={<>The <Accent>Charcoal</Accent> Menu</>}
            subtitle="Fired to order over live charcoal. Prices in ₹."
          />
        </ScrollReveal>

        {/* tabs */}
        <ScrollReveal delay={80}>
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {menu.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                aria-controls="menu-panel"
                onClick={() => setActive(c.id)}
                className={`rounded-full border px-5 py-3.5 text-xs tracking-wide transition-all ${
                  active === c.id
                    ? "border-transparent bg-gradient-to-br from-ember to-ember-light font-semibold text-charcoal"
                    : "border-line text-muted hover:text-cream"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* dishes */}
        <ScrollReveal delay={120}>
          <div
            key={current.id}
            id="menu-panel"
            role="tabpanel"
            className="grid animate-fade gap-x-12 gap-y-0 md:grid-cols-2"
          >
            {current.dishes.map((d) => (
              <div
                key={d.name}
                className="flex items-baseline gap-4 border-b border-dashed border-line py-4"
              >
                <div className="flex-1">
                  <div className="font-display text-lg font-semibold text-cream">
                    {d.veg && <span className="mr-1.5 text-sm text-green-400">●</span>}
                    {d.name}
                    {d.spicy && spicyIcon(d.spicy)}
                    {d.popular && (
                      <span className="ml-2 align-middle rounded bg-ember/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ember">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs font-light text-muted">
                    {d.description}
                  </div>
                </div>
                <div className="dish-leader" aria-hidden />
                <div className="whitespace-nowrap font-display text-lg font-bold text-amber">
                  {d.price}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={160}>
          <p className="mt-12 text-center text-xs font-light text-muted">
            All dishes fired fresh over{" "}
            <span className="rounded bg-amber/10 px-2.5 py-1 text-[11px] tracking-wide text-amber">
              Live Charcoal
            </span>{" "}
            ·{" "}
            <span className="rounded bg-amber/10 px-2.5 py-1 text-[11px] tracking-wide text-amber">
              Veg &amp; Non-Veg
            </span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}