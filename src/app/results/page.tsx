import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { highlights } from "@/content/highlights";
import { resultHighlights } from "@/content/results";
import { outcomes } from "@/content/stats";

export const metadata: Metadata = {
  title: "Results",
  description:
    "JEE, NEET and PU board results from New Vibrant PU College, Moodbidri.",
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        title="Outcomes that build trust"
        description="Board ranks, JEE district toppers, and consistent medical and engineering admissions."
      />

      <Section tone="paper">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-brand">
                {item.value.toLocaleString("en-IN")}
                {item.suffix}
              </p>
              <p className="mt-2 text-sm tracking-wide text-muted uppercase">{item.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Named highlights" tone="paper">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <article key={`${item.student}-${item.title}`} className="border border-line bg-surface">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt={item.student} fill className="object-cover" sizes="400px" />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
                  {item.badge}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
                <p className="mt-4 text-sm font-semibold text-brand">{item.student}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Result summaries" tone="soft">
        <div className="grid gap-5 md:grid-cols-3">
          {resultHighlights.map((item) => (
            <article key={item.title} className="border border-brand/15 bg-white p-6">
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
