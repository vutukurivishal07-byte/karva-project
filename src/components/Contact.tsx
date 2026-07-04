import { InstagramIcon, WhatsAppIcon, PhoneIcon, MapPinIcon } from "@/components/icons";
import ScrollReveal from "./ui/ScrollReveal";
import { business } from "@/data/business";

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-charcoal-100 to-charcoal py-20 text-center">
      <div className="mx-auto max-w-[1180px] px-5">
        <ScrollReveal delay={0}>
          <div className="mb-3 text-xs uppercase tracking-[4px] text-ember">Hungry yet?</div>
          <h2 className="font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            Come grab a{" "}
            <span className="italic bg-gradient-to-br from-ember to-amber bg-clip-text text-transparent">
              smoky plate
            </span>
            .
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-light text-muted">
            Open daily from 5 PM. Walk in, call ahead, or order online — the charcoal&apos;s already lit.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mt-9 flex justify-center gap-4">
            <a
              href={`tel:${business.phoneHref}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-ember to-ember-light px-7 py-3.5 text-sm font-semibold text-charcoal shadow-ember transition hover:-translate-y-0.5"
            >
              <PhoneIcon className="w-5 h-5" /> Call {business.phoneDisplay}
            </a>
            <a
              href={business.mapsShare}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-cream transition hover:border-ember hover:text-ember"
            >
              Get Directions
            </a>
          </div>
        </ScrollReveal>

        {/* socials */}
        <ScrollReveal delay={200}>
          <div className="mt-8 flex justify-center gap-3 sm:gap-4">
            <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-charcoal-50 text-cream transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-ember hover:to-ember-light hover:text-charcoal" aria-label="Instagram" title="Instagram">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-charcoal-50 text-cream transition hover:-translate-y-1 hover:bg-[#25D366] hover:text-charcoal" aria-label="WhatsApp" title="WhatsApp">
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <a href={`tel:${business.phoneHref}`} className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-charcoal-50 text-cream transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-ember hover:to-ember-light hover:text-charcoal" aria-label="Call" title="Call">
              <PhoneIcon className="w-5 h-5" />
            </a>
            <a href={business.mapsShare} target="_blank" rel="noopener noreferrer" className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-charcoal-50 text-cream transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-ember hover:to-ember-light hover:text-charcoal" aria-label="Map" title="Map">
              <MapPinIcon className="w-5 h-5" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
