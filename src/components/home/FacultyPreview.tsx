import Link from "next/link";
import { facultyGroups } from "@/content/faculty";
import { Section } from "@/components/ui/Section";

const featured = [
  {
    subject: "Physics",
    ...facultyGroups[0].members[0],
  },
  {
    subject: "Biology",
    ...facultyGroups[3].members[0],
  },
  {
    subject: "Chemistry",
    ...facultyGroups[1].members[0],
  },
  {
    subject: "Chemistry",
    ...facultyGroups[1].members[1],
  },
  {
    subject: "Mathematics",
    ...facultyGroups[2].members[0],
  },
  {
    subject: "Biology",
    ...facultyGroups[3].members[2],
  },
];

export function FacultyPreview() {
  return (
    <Section
      id="faculty-preview"
      tone="soft"
      eyebrow="Expert faculty"
      title="Teachers with proven NEET and JEE results"
      description="A sample of the VAIL faculty network — experienced mentors across Physics, Chemistry, Mathematics and Biology."
    >
      <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        {featured.map((member) => (
          <article
            key={member.name}
            className="w-[min(78vw,280px)] shrink-0 border border-line bg-white p-5 md:w-auto"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
              {member.subject}
            </p>
            <h3 className="font-display mt-2 text-lg font-semibold text-ink">{member.name}</h3>
            <p className="mt-1 text-sm text-muted">{member.role}</p>
            {member.experience && (
              <p className="mt-3 text-xs font-medium text-ink">{member.experience} experience</p>
            )}
            {member.notes && (
              <p className="mt-1 text-xs leading-relaxed text-muted">{member.notes}</p>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8">
        <Link
          href="/faculty"
          className="inline-flex text-sm font-semibold text-brand transition hover:text-brand-deep"
        >
          Meet the full faculty →
        </Link>
      </div>
    </Section>
  );
}
