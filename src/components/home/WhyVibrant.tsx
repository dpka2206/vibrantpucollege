import Image from "next/image";
import { comparisonRows } from "@/content/comparison";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function WhyVibrant() {
  return (
    <Section
      id="why-vibrant"
      tone="surface"
      eyebrow="Why Vibrant"
      title="Built differently from typical PU coaching"
      description="Integrated residential coaching versus fragmented board-plus-tuition setups."
    >
      <Reveal>
        <div className="mb-8 grid grid-cols-2 gap-2 md:grid-cols-4">
          {[
            { src: "/images/campus/campus-1.jpg", alt: "Campus academic block" },
            { src: "/images/gallery/g8.jpg", alt: "Vibrant campus activity" },
            { src: "/images/campus/hero-1.jpg", alt: "College grounds" },
            { src: "/images/gallery/g3.jpg", alt: "Student community" },
          ].map((image) => (
            <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 22vw"
              />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="divide-y divide-line border border-line bg-white">
          <div className="hidden grid-cols-[0.9fr_1.2fr_1.2fr] gap-4 bg-paper px-5 py-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase md:grid">
            <span>Aspect</span>
            <span className="text-brand">New Vibrant PU</span>
            <span>Typical setup</span>
          </div>
          {comparisonRows.map((row) => (
            <div
              key={row.aspect}
              className="grid gap-2 px-5 py-4 md:grid-cols-[0.9fr_1.2fr_1.2fr] md:gap-4 md:items-start"
            >
              <p className="text-sm font-semibold text-ink">{row.aspect}</p>
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-brand uppercase md:hidden">
                  New Vibrant PU
                </p>
                <p className="text-sm leading-relaxed text-brand-deep">{row.vibrant}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-muted uppercase md:hidden">
                  Typical setup
                </p>
                <p className="text-sm leading-relaxed text-muted">{row.others}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
