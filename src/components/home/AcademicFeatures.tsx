import Image from "next/image";
import { academicFeatures } from "@/content/campus";
import { Section } from "@/components/ui/Section";

export function AcademicFeatures() {
  return (
    <Section
      id="academic-system"
      tone="soft"
      eyebrow="Academic system"
      title="What supports every Vibrantian"
      description="Core faculty available 12+ hours daily for academics, and reachable 24×7 for student wellbeing."
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/images/campus/campus-2.jpg"
            alt="Academic block at New Vibrant PU College"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {academicFeatures.map((item) => (
            <li key={item} className="border-t border-brand/25 pt-4">
              <p className="text-sm leading-snug font-medium text-ink">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
