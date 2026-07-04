import ScrollReveal from "./ui/ScrollReveal";
import { business } from "@/data/business";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-charcoal py-5 pb-20 text-center text-xs text-muted">
      <ScrollReveal>
        <div className="mx-auto max-w-[1180px] px-5">
          <span>© {year} {business.name}. {business.address.city}.</span>
          {" · "}
          <span>Charcoal-fired daily · Built with 🔥</span>
        </div>
      </ScrollReveal>
    </footer>
  );
}
