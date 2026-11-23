import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { courses } from "@/content/courses";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore Vistaara, Akanksha and Medical Excel — integrated NEET, JEE and CET programs at New Vibrant PU College.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Integrated classroom programs"
        description="PUC academics paired with competitive coaching — designed by VAIL’s core faculty team."
      />
      <Section>
        <div className="space-y-8">
          {courses.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="grid overflow-hidden rounded-xl border border-line bg-surface transition hover:shadow-md md:grid-cols-[280px_1fr]"
            >
              <div className="relative min-h-[200px]">
                <Image
                  src={course.image}
                  alt={course.name}
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
                  {course.duration} · {course.focus}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold">{course.name}</h2>
                <p className="mt-2 text-muted">{course.tagline}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{course.summary}</p>
                <p className="mt-5 text-sm font-semibold text-brand">View program details →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
