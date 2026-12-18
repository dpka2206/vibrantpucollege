import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { CheckList, FeatureCards } from "@/components/ui/Kit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { curriculum, longTerm } from "@/content/campus";
import { courses } from "@/content/courses";

export const metadata: Metadata = { title: "Integrated Coaching Curriculum", description: "PCMB and PCMC combinations with integrated NEET, JEE and CET coaching." };

const combinations = [
  { code: "PCMB", subjects: "Physics, Chemistry, Mathematics & Biology" },
  { code: "PCMC", subjects: "Physics, Chemistry, Mathematics & Computer Science" },
];

export default function CurriculumPage() {
  return (
    <>
      <PageHero eyebrow="Curriculum" title="Integrated Coaching Curriculum" description="Board and entrance exam preparation run together from day one." />
      <Section title="Combinations Offered">
        <div className="grid gap-4 md:grid-cols-2">
          {combinations.map((c) => (
            <div key={c.code} className="rounded-2xl bg-gradient-to-br from-navy to-navy-deep p-8 text-white shadow-xl">
              <p className="font-display text-5xl font-extrabold text-sun">{c.code}</p>
              <p className="mt-1 text-sm">{c.subjects}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-xl bg-cream p-4 text-center text-sm font-semibold">Language 1: English · Language 2: Kannada / Hindi / Sanskrit</p>
      </Section>
      <Section title="Our Programmes" tone="soft">
        <ul className="grid gap-4 md:grid-cols-3">
          {courses.map((course) => (
            <li key={course.slug}>
              <Link href={`/courses/${course.slug}`} className="group block h-full overflow-hidden card card-link">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={course.image} alt="" fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                <p className="text-xs font-bold text-crimson">{course.focus}</p>
                <p className="font-display mt-1 text-xl font-bold text-navy">{course.name}</p>
                <p className="mt-2 text-sm text-muted">{course.tagline}</p>
                <p className="mt-3 text-sm font-bold text-navy underline underline-offset-4">View programme</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="How We Teach"><FeatureCards groups={curriculum} /></Section>
      <Section id="long-term" title="NEET & JEE Long Term" description="Administered by Vibrant Academy for Innovative Learning." tone="cream">
        <div className="rounded-xl bg-white p-5"><CheckList items={longTerm} /></div>
      </Section>
      <FinalCta />
    </>
  );
}
