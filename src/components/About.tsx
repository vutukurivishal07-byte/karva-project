import SectionHeading, { Accent } from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { business } from "@/data/business";

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="inline-block h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 18.3 5.9 21.2l1.3-6.6L2.4 9.9l6.6-.8z" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-gradient-to-b from-charcoal to-charcoal-100 py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Our Story"
            title={<>Born from <Accent>fire &amp; flavour</Accent></>}
          />
        </ScrollReveal>

        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <ScrollReveal delay={80}>
              <p className="text-base text-muted">
                <strong className="font-medium text-cream">Karva — The Charcoal Fusion</strong> started as a simple food stall with a single belief: real flavour comes from real fire.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="mt-4 text-base text-muted">
                Unlike gas-grilled shortcuts, every dish at Karva is cooked over <strong className="font-medium text-cream">live charcoal</strong> — the way street food was meant to be. The smoke, the sear, the charred edges — that&apos;s the fusion we&apos;re named after.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <blockquote className="my-7 border-l-[3px] border-ember pl-6 font-display text-2xl italic text-cream">
                &ldquo;Where the smoke hits different, the grills stay honest, and every bite carries that fire.&rdquo;
              </blockquote>
            </ScrollReveal>
            <ScrollReveal delay={320}>
              <p className="text-base text-muted">
                From kebabs to grills, each plate is marinated in aromatic spices, fired to order, and served hot off the flame. No warmers, no reheats — just honest charcoal craft.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <p className="mt-4 text-base text-muted">
                Tucked into <strong className="font-medium text-cream">Kondapur, Hyderabad</strong>, Karva is where the city comes after dark for smoky plates, good company and food that tastes the way it should.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200} direction="right" distance={40}>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-card">
                <img
                  src={business.stallPhoto}
                  alt="Karva The Charcoal Fusion stall"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 right-2 rounded-2xl bg-gradient-to-br from-ember to-ember-light px-7 py-6 text-center shadow-ember sm:-right-6">
                <div className="flex items-center justify-center font-display text-4xl font-black leading-none text-charcoal">
                  4.8
                  <span className="ml-1.5"><StarIcon /></span>
                </div>
                <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-charcoal">Google Rated</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}