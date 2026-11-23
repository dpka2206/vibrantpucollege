import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { aboutCopy, leadership } from "@/content/leadership";
import { aboutStats } from "@/content/stats";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about New Vibrant PU College, VAIL, our mission, vision, and leadership at Moodbidri.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A flagship PU college by VAIL"
        description="Vibrant Academy for Innovative Learning brings two decades of NEET, JEE and CET expertise into a residential college at Moodbidri."
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
            <Image
              src="/images/campus/about.jpg"
              alt="New Vibrant PU College campus"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <p className="text-base leading-relaxed text-muted">{aboutCopy.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{aboutCopy.availability}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-line bg-surface p-6 text-center">
              <p className="font-display text-3xl font-semibold text-brand-deep">{stat.value}</p>
              <p className="mt-2 text-sm tracking-wide text-muted uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft" title="Mission" description={aboutCopy.mission}>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-semibold">Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{aboutCopy.vision}</p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold">Institutional objectives</h3>
            <ul className="mt-3 space-y-3">
              {aboutCopy.objectives.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="From the leadership desk">
        <div className="grid gap-8 md:grid-cols-2">
          {[leadership.principal, leadership.ceo].map((person) => (
            <article key={person.name} className="rounded-xl border border-line bg-surface p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full">
                  <Image src={person.image} alt={person.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{person.name}</h3>
                  <p className="text-sm text-brand">{person.title}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">{person.message}</p>
            </article>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
