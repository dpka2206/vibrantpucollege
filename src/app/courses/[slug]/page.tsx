import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/FinalCta";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { courses, getCourse } from "@/content/courses";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: course.name,
    description: course.summary,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <>
      <PageHero
        eyebrow={course.focus}
        title={course.name}
        description={course.tagline}
      />
      <Section>
        <div className="grid items-start gap-10 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-base leading-relaxed text-muted">{course.summary}</p>
            <ul className="mt-8 space-y-4">
              {course.details.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/admissions">Apply Now</Button>
              <Button href="/contact" variant="secondary">
                Talk to Admissions
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={course.image}
              alt={course.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </Section>
      <Section title="Other programmes" tone="soft">
        <ul className="grid gap-4 md:grid-cols-2">
          {courses.filter((c) => c.slug !== course.slug).map((c) => (
            <li key={c.slug}>
              <Link href={`/courses/${c.slug}`} className="block h-full rounded-2xl bg-white p-6 card card-link">
                <span className="text-xs font-extrabold text-crimson">{c.focus}</span>
                <span className="t-card block  text-navy-deep">{c.name}</span>
                <span className="mt-1 block text-sm text-muted">{c.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
