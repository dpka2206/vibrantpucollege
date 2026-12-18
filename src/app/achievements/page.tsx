import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { Icon } from "@/components/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Achievements", description: "Awards and milestones of New Vibrant PU College." };

const awards = [
  { year: "2026", title: "Emerging Centre of Academic Excellence & Future Leaders Award", by: "Times Business Awards" },
  { year: "2025", title: "Best Educational Institute Award", by: "Mangalore Productivity Council" },
  { year: "2026", title: "Indian Education Excellence Award", by: "Conferred on Mr. S. M. Basha" },
  { year: "2025", title: "Karnataka Shikshana Rathna Award", by: "Conferred on Dr. Sharath Gore" },
];

const milestones = [
  { value: "200+", label: "Government MBBS seats since 2022" },
  { value: "300+", label: "Engineering admissions including IITs and NITs since 2022" },
  { value: "1300+", label: "Students on campus" },
  { value: "45,000+", label: "Engineers guided by our core faculty over the years" },
  { value: "5,000+", label: "Doctors guided by our core faculty over the years" },
];

export default function AchievementsPage() {
  return (
    <>
      <PageHero eyebrow="Achievements" title="Recognitions & milestones" />
      <Section title="Awards">
        <ul className="grid gap-4 md:grid-cols-2">
          {awards.map((a) => (
            <li key={a.title} className="rise flex gap-5 rounded-2xl border-l-8 border-sun bg-white p-6 card">
              <Icon name="award" className="h-10 w-10 text-navy" />
              <div>
                <p className="text-xs font-bold text-crimson">{a.year}</p>
                <h3 className="font-display text-lg font-bold leading-snug text-navy">{a.title}</h3>
                <p className="mt-1 text-sm text-muted">{a.by}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Milestones" tone="navy">
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {milestones.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end rounded-2xl border border-white/15 bg-white/5 p-6 last:sm:max-xl:col-span-2">
              <dt className="mt-2 text-sm text-white/80">{m.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-sun 2xl:text-4xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="V-Charity" description="The social outreach initiative of Vibrant Education Charitable Trust." tone="lilac">
        <p className="max-w-3xl text-lg leading-8">
          V-Charity supports deserving students through scholarships, distributes bedsheets and essentials to school children, assists underprivileged families and has provided a complete solar power system to a family in Moodbidri.
        </p>
      </Section>
      <FinalCta />
    </>
  );
}
