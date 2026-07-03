import { WhatsAppIcon, PhoneIcon } from "@/components/icons";
import { business } from "@/data/business";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={business.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-charcoal shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:scale-110"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <WhatsAppIcon className="w-[26px] h-[26px]" />
      </a>
      <a
        href={`tel:${business.phoneHref}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-ember to-ember-light text-charcoal shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition hover:scale-110"
        aria-label="Call"
        title="Call"
      >
        <PhoneIcon className="w-[26px] h-[26px]" />
      </a>
    </div>
  );
}
