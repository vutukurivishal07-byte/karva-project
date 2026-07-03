type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: Props) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      <div className="mb-3 text-xs uppercase tracking-[4px] text-ember">
        {eyebrow}
      </div>
      <h2 className="text-4xl font-bold leading-tight tracking-tight text-cream sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base font-light text-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="italic bg-gradient-to-br from-ember to-amber bg-clip-text text-transparent">
      {children}
    </span>
  );
}