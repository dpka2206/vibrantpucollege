import type { Metadata } from "next";
import { FacultyBrowser } from "@/components/FacultyBrowser";
import { FinalCta } from "@/components/FinalCta";
import { PersonCard } from "@/components/ui/Kit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { campusDoctors } from "@/content/faculty";

export const metadata: Metadata = { title: "Faculty", description: "Department-wise faculty of New Vibrant PU College, Moodubidire." };

export default function FacultyPage() {
  return (
    <>
      <PageHero eyebrow="Faculty" title="Meet the V-Team" description="Experienced subject specialists who teach, mentor and clear doubts." />
      <FacultyBrowser />
      <Section title="On-Campus Doctors" tone="soft">
        <ul className="people">
          {campusDoctors.map((d) => <PersonCard key={d.name} photo={d.photo} name={d.name} sub="Medical assistance" />)}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
