import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Competitive Exams", description: "Preparation for NEET, JEE, K-CET, NATA and NDA at New Vibrant PU College." };

const exams = [
  { name: "NEET-UG", by: "National Testing Agency", leads: "MBBS, BDS, AYUSH and allied medical courses", prep: "Integrated from day one for PCMB, with All India test series." },
  { name: "JEE Main", by: "National Testing Agency", leads: "NITs, IIITs and other engineering institutes", prep: "Concept-first teaching with rigorous problem practice." },
  { name: "JEE Advanced", by: "The IITs", leads: "Indian Institutes of Technology", prep: "Advanced problem solving for JEE Main qualifiers." },
  { name: "K-CET", by: "Karnataka Examinations Authority", leads: "Engineering, agriculture, pharmacy and more in Karnataka", prep: "Prepared alongside the PUC syllabus." },
  { name: "NATA", by: "Council of Architecture", leads: "Architecture degree programmes", prep: "Special coaching by experienced trainers." },
  { name: "NDA", by: "Union Public Service Commission", leads: "Army, Navy and Air Force through the National Defence Academy", prep: "Special coaching with aptitude and interview skills." },
];

export default function ExamsPage() {
  return (
    <>
      <PageHero eyebrow="Competitive Exams" title="Exams we prepare you for" description="One timetable for your board exams and entrance exams." />
      <Section tone="soft">
        <ul className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {exams.map((exam) => (
            <li key={exam.name} className="rise overflow-hidden card">
              <h2 className="font-display bg-navy px-6 py-4 text-2xl font-extrabold text-white">{exam.name}</h2>
              <dl className="space-y-3 p-6 text-sm">
                <div><dt className="text-xs font-extrabold uppercase tracking-wide text-crimson">Conducted by</dt><dd className="text-muted">{exam.by}</dd></div>
                <div><dt className="text-xs font-extrabold uppercase tracking-wide text-crimson">Leads to</dt><dd className="text-muted">{exam.leads}</dd></div>
                <div><dt className="text-xs font-extrabold uppercase tracking-wide text-crimson">How we prepare you</dt><dd className="text-muted">{exam.prep}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button href="/results">See our results</Button>
          <Button href="/curriculum#long-term" variant="secondary">Long Term programme</Button>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
