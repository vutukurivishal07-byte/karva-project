"use client";

import { useState, useEffect } from "react";
import Button from "./ui/Button";
import SectionHeading, { Accent } from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { MapPinIcon, PhoneIcon, ClockIcon } from "@/components/icons";
import { business } from "@/data/business";

function HoursTable() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  return (
    <table className="mt-2 w-full text-sm">
      <tbody>
        {business.hours.map((h) => (
          <tr
            key={h.day}
            className={today === h.dow ? "text-amber font-semibold" : ""}
          >
            <td className={`py-1.5 ${today === h.dow ? "text-amber" : "text-muted"}`}>
              {h.day}
              {today === h.dow && " · Today"}
            </td>
            <td className={`py-1.5 text-right ${today === h.dow ? "text-amber" : "text-cream"}`}>
              {h.open} – {h.close}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    business.mapEmbedQuery
  )}&output=embed`;

  return (
    <section id="location" className="bg-charcoal-100 py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Come Find The Smoke"
            title={<>
              Where we&apos;re <Accent>firing</Accent>
            </>}
          />
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* info card */}
          <ScrollReveal delay={80} direction="left" distance={40}>
            <div className="rounded-2xl border border-line bg-charcoal-50 p-8 shadow-card">
              <h3 className="font-display text-2xl">Karva — The Charcoal Fusion</h3>
              <p className="mb-6 text-sm text-muted">{business.nameTelugu}</p>

              <div className="flex gap-4 border-t border-line py-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-ember/12 text-ember">
                  <MapPinIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="mb-1 text-[11px] uppercase tracking-[2px] text-muted">Address</div>
                  <div className="text-sm text-cream">{business.address.full}</div>
                </div>
              </div>

              <div className="flex gap-4 border-t border-line py-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-ember/12 text-ember">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="mb-1 text-[11px] uppercase tracking-[2px] text-muted">Call / Reserve</div>
                  <div className="text-sm text-cream">
                    <a href={`tel:${business.phoneHref}`}>{business.phoneDisplay}</a>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 border-t border-line py-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-ember/12 text-ember">
                  <ClockIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="mb-1 text-[11px] uppercase tracking-[2px] text-muted">Opening Hours</div>
                  <HoursTable />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={business.mapsShare} external>Get Directions →</Button>
                <Button href={`tel:${business.phoneHref}`} variant="ghost">Call Us</Button>
              </div>
            </div>
          </ScrollReveal>

          {/* map */}
          <ScrollReveal delay={180} direction="right" distance={40}>
            <div className="min-h-[300px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-line bg-charcoal-50 shadow-card">
              <iframe
                src={mapSrc}
                title="Karva location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-iframe h-full min-h-[300px] sm:min-h-[420px] w-full border-0"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
