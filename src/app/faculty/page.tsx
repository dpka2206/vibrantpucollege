import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { facultyGroups } from "@/content/faculty";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Meet the expert NEET and JEE faculty team at New Vibrant PU College, Moodbidri.",
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Expert faculty team"
        description="Some of Karnataka’s strongest NEET and JEE teachers — available for guided study and doubt support beyond classroom hours."
      />
      {facultyGroups.map((group, index) => (
        <Section
          key={group.subject}
          title={group.subject}
          tone={index % 2 === 1 ? "surface" : "default"}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.members.map((member) => (
              <article
                key={member.name}
                className="rounded-xl border border-line bg-paper/80 p-5"
              >
                <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-brand">{member.role}</p>
                {member.experience && (
                  <p className="mt-2 text-xs tracking-wide text-muted uppercase">
                    {member.experience} experience
                  </p>
                )}
                {member.notes && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.notes}</p>
                )}
              </article>
            ))}
          </div>
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
