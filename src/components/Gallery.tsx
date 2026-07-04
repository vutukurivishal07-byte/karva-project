import SectionHeading, { Accent } from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { gallery, type GalleryImage } from "@/data/gallery";

const spanClass: Record<NonNullable<GalleryImage["span"]>, string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  default: "",
};

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <ScrollReveal>
          <div className="mb-14 text-center">
            <div className="mb-3 text-xs uppercase tracking-[4px] text-ember">
              From The Flame
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-cream sm:text-5xl md:text-6xl">
              A peek at the <Accent>grill</Accent>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-light text-muted">
              Smoky plates, charred edges and live-fire moments from the Karva kitchen.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 auto-rows-[200px] gap-3.5 sm:grid-cols-4">
          {gallery.map((img, i) => (
            <ScrollReveal
              key={img.src}
              as="figure"
              delay={i * 80}
              className={`group relative overflow-hidden rounded-xl bg-charcoal-50 ${spanClass[img.span ?? "default"]}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover brightness-[0.85] saturate-[0.85] transition-all duration-500 hover:scale-110 hover:brightness-100 hover:saturate-100"
                loading="lazy"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
              />
              <figcaption className="absolute bottom-3 left-3 z-10 text-xs font-medium tracking-wide text-cream opacity-0 transition-all duration-500 [transform:translateY(8px)] group-hover:opacity-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0">
                {img.label}
              </figcaption>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
