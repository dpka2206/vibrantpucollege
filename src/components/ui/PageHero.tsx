type PageHeroProps = {
  title: string;
  description?: string;
  eyebrow?: string;
};

export function PageHero({ title, description, eyebrow }: PageHeroProps) {
  return (
    <div className="relative overflow-hidden bg-navy-deep text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "linear-gradient(115deg, rgba(13,122,79,0.35) 0%, transparent 48%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display max-w-3xl text-4xl leading-tight font-semibold md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
