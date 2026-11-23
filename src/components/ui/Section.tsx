import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?:
    | "paper"
    | "soft"
    | "navySoft"
    | "brand"
    | "brandDeep"
    | "navy"
    | "ink"
    | "default"
    | "surface";
};

const tones = {
  default: "bg-transparent",
  paper: "bg-paper",
  soft: "bg-brand-soft",
  navySoft: "bg-navy-soft",
  surface: "bg-surface border-y border-line",
  brand: "bg-brand text-white",
  brandDeep: "bg-brand-deep text-white",
  navy: "bg-navy-deep text-white",
  ink: "bg-ink text-white",
};

const darkTones = new Set(["brand", "brandDeep", "navy", "ink"]);

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "paper",
}: SectionProps) {
  const isDark = darkTones.has(tone);

  return (
    <section id={id} className={`scroll-mt-28 py-12 md:py-16 ${tones[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        {(eyebrow || title || description) && (
          <div className="mb-8 max-w-3xl md:mb-10">
            {eyebrow && (
              <p
                className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${
                  isDark ? "text-white/55" : "text-brand"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={`font-display text-3xl leading-tight font-semibold md:text-4xl ${
                  isDark ? "text-white" : "text-ink"
                }`}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                className={`mt-4 text-base leading-relaxed md:text-lg ${
                  isDark ? "text-white/65" : "text-muted"
                }`}
              >
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
