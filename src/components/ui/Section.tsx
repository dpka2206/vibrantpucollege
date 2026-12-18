import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: "surface" | "soft" | "cream" | "lilac" | "navy" | "paper" | "default";
};

const tones = {
  default: "bg-white",
  paper: "bg-white",
  surface: "bg-white",
  soft: "bg-navy-soft",
  cream: "bg-cream/60",
  lilac: "bg-lilac",
  navy: "bg-navy-deep text-white",
};

/** A full-width band with a left-aligned heading. */
export function Section({ id, eyebrow, title, description, children, className = "", tone = "surface" }: SectionProps) {
  const dark = tone === "navy";
  return (
    <section id={id} className={`gutter scroll-mt-24 py-12 md:py-16 ${tones[tone]} ${className}`}>
      <div className="wrap">
        {(eyebrow || title || description) && (
          <div className="rise mb-8 max-w-3xl">
            {eyebrow && <p className={`t-eyebrow mb-2 ${dark ? "text-sun" : "text-crimson"}`}>{eyebrow}</p>}
            {title && <h2 className={`t-section ${dark ? "text-white" : "text-navy-deep"}`}>{title}</h2>}
            <span className="mt-3 block h-1.5 w-14 rounded-full bg-sun" />
            {description && <p className={`mt-4 text-pretty text-base leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
