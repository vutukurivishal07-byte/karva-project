import Button from "./ui/Button";
import ScrollReveal from "./ui/ScrollReveal";
import { business } from "@/data/business";

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#f5a623" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 18.3 5.9 21.2l1.3-6.6L2.4 9.9l6.6-.8z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <header
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* background photo */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url('${business.stallPhoto}')` }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,10,8,0.55) 0%, rgba(13,10,8,0.35) 40%, rgba(13,10,8,0.95) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, rgba(255,107,44,0.22), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(245,166,35,0.12), transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 pt-24">
        <ScrollReveal delay={0}>
          <span className="mb-5 inline-flex items-center gap-2.5 text-xs uppercase tracking-[4px] text-amber">
            <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_12px] shadow-ember" />
            Charcoal-fired • Kondapur, Hyderabad
          </span>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <h1 className="max-w-[14ch] font-display text-4xl font-black leading-[1.05] tracking-tight text-cream sm:text-7xl md:text-8xl">
            Where the <span className="italic bg-gradient-to-br from-ember to-amber bg-clip-text text-transparent">smoke</span> hits different.
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <p className="mt-2.5 font-display text-xl text-muted sm:text-2xl md:text-3xl">
            {business.nameTelugu}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={240}>
          <p className="mt-6 max-w-2xl text-base font-light text-cream/85 sm:text-lg">
            {business.concept}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={320}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="#menu">View the Menu →</Button>
            <Button href="#location" variant="ghost">Find the Stall</Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </span>
              <span className="font-display text-2xl font-bold text-amber">4.8</span>
              <span className="text-[11px] uppercase tracking-[2px] text-muted">Google Rating</span>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-amber">5 PM</div>
              <div className="text-[11px] uppercase tracking-[2px] text-muted">Opens Daily</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold leading-tight text-amber">Live<br />Charcoal</div>
              <div className="text-[11px] uppercase tracking-[2px] text-muted">Smoked Fresh</div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to the about section"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 px-4 py-4 text-[11px] uppercase tracking-[3px] text-muted animate-bob focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded"
      >
        Scroll ↓
      </a>
    </header>
  );
}