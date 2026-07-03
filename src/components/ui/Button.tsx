import Link from "next/link";

type Variant = "primary" | "ghost";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

const base =
  "inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember";
const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-ember to-ember-light text-charcoal shadow-ember hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(255,107,44,0.55)]",
  ghost:
    "border border-line text-cream hover:border-ember hover:text-ember",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("/")) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}