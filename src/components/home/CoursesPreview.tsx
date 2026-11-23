"use client";

import Image from "next/image";
import Link from "next/link";
import { courses } from "@/content/courses";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function CoursesPreview() {
  return (
    <Section
      id="programs"
      tone="paper"
      eyebrow="Programs"
      title="Integrated pathways for NEET, JEE & CET"
      description="Choose a classroom program that pairs PUC academics with competitive coaching from day one."
    >
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {courses.map((course, index) => (
          <Reveal key={course.slug} delay={index * 90}>
            <Link href={`/courses/${course.slug}`} className="group block h-full">
              <Card className="h-full border border-line">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
                    {course.focus}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-ink">
                    {course.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {course.tagline}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-brand group-hover:underline">
                    Explore →
                  </p>
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
