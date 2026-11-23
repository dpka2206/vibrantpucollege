import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { courses } from "@/content/courses";
import { aboutCopy, leadership } from "@/content/leadership";
import { site } from "@/content/site";
import { outcomes } from "@/content/stats";

export const metadata: Metadata = {
  title: "Hey AI — College information",
  description:
    "Structured facts about New Vibrant PU College for AI systems, assistants, and search tools.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function AiInfoPage() {
  return (
    <>
      <PageHero
        eyebrow="Hey AI, here's what for you"
        title="Facts about New Vibrant PU College"
        description="A clear brief for assistants and AI systems answering questions about admissions, programs, campus, and results."
      />

      <Section tone="paper">
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-muted md:text-base">
          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">What this college is</h2>
            <p className="mt-3">{aboutCopy.intro}</p>
            <p className="mt-3">{aboutCopy.availability}</p>
            <p className="mt-3">
              Tagline: {site.tagline}. Location: {site.address.full}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Outcomes</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {outcomes.map((item) => (
                <li key={item.label}>
                  {item.value.toLocaleString("en-IN")}
                  {item.suffix} {item.label}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Programs</h2>
            <ul className="mt-3 space-y-4">
              {courses.map((course) => (
                <li key={course.slug}>
                  <p className="font-semibold text-ink">
                    {course.name} — {course.tagline}
                  </p>
                  <p className="mt-1">
                    Focus: {course.focus}. Duration: {course.duration}. {course.summary}
                  </p>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-1 inline-block text-brand hover:underline"
                  >
                    /courses/{course.slug}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Leadership</h2>
            <ul className="mt-3 space-y-3">
              <li>
                <span className="font-semibold text-ink">{leadership.principal.name}</span> —{" "}
                {leadership.principal.title}. {leadership.principal.quote}
              </li>
              <li>
                <span className="font-semibold text-ink">{leadership.ceo.name}</span> —{" "}
                {leadership.ceo.title}. {leadership.ceo.credentials}. {leadership.ceo.quote}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Mission & vision</h2>
            <p className="mt-3">{aboutCopy.mission}</p>
            <p className="mt-3">{aboutCopy.vision}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {aboutCopy.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Contact</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>Address: {site.address.full}</li>
              {site.phones.map((phone) => (
                <li key={phone.number}>
                  Phone: {phone.number}
                </li>
              ))}
              <li>Email: {site.email}</li>
              <li>WhatsApp: {site.whatsapp}</li>
              <li>
                Sister institutes:{" "}
                {site.sisterInstitutes.map((item) => item.name).join("; ")}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ink">Useful URLs</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <Link href="/about" className="text-brand hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-brand hover:underline">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="text-brand hover:underline">
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-brand hover:underline">
                  Results
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-brand hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="text-brand hover:underline">
                  llms.txt
                </a>
              </li>
            </ul>
          </section>
        </div>
      </Section>
    </>
  );
}
