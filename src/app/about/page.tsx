import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/FinalCta";
import { Icon, type IconName } from "@/components/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { directors } from "@/content/faculty";
import { aboutCopy, principal } from "@/content/leadership";

export const metadata: Metadata = { title: "About Us", description: "Vision, mission, principal's message and trustees of New Vibrant PU College." };

const purpose: { title: string; text: string; icon: IconName }[] = [
  { title: "Our Vision", text: aboutCopy.vision, icon: "globe" },
  { title: "Our Mission", text: aboutCopy.mission, icon: "award" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Together we will make a difference" description={aboutCopy.intro} />
      <Section tone="soft">
        <ul className="grid gap-5 md:grid-cols-2">
          {purpose.map((item) => (
            <li key={item.title} className="rise rounded-2xl bg-white p-8 card">
              <span className="icon-chip"><Icon name={item.icon} className="h-7 w-7" /></span>
              <h2 className="font-display mt-4 text-2xl font-extrabold text-navy-deep">{item.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="principal" eyebrow="Principal’s Message" title="From the Principal’s Desk" tone="cream">
        <div className="grid items-start gap-10 xl:grid-cols-[0.8fr_1fr]">
          <figure className="overflow-hidden rounded-2xl bg-white shadow-xl xl:sticky xl:top-28">
            <div className="relative aspect-[3/2]">
              <Image src={principal.image} alt={principal.name} fill sizes="(max-width: 1280px) 100vw, 600px" className="object-cover" />
            </div>
            <figcaption className="p-5">
              <span className="t-card block  text-navy-deep">{principal.name}</span>
              <span className="text-sm text-muted">{principal.title}</span>
            </figcaption>
          </figure>
          <div className="max-w-2xl space-y-4 text-base leading-8">
            {principal.message.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </Section>
      <Section eyebrow="Leadership" title="Trustees">
        <ul className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {directors.map((d) => (
            <li key={d.id} className="rise flex gap-5 rounded-2xl bg-white p-5 card">
              <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-navy-soft">
                <Image src={d.photo} alt={d.name} fill sizes="96px" className="object-cover object-top" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-crimson">{d.office}</p>
                <h3 className="t-card text-navy-deep">{d.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{d.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
