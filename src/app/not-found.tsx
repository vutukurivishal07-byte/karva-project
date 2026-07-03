import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-5 text-center">
      <p className="mb-3 text-xs uppercase tracking-[4px] text-ember">404</p>
      <h1 className="font-display text-6xl font-black text-cream sm:text-8xl">
        Lost the <span className="italic bg-gradient-to-br from-ember to-amber bg-clip-text text-transparent">smoke</span>?
      </h1>
      <p className="mt-4 max-w-md text-base font-light text-muted">
        This page went up in charcoal. Let&apos;s get you back to the grill.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-ember to-ember-light px-7 py-3.5 text-sm font-semibold text-charcoal shadow-ember"
      >
        ← Back to Karva
      </Link>
    </main>
  );
}