import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { academicFeatures, campusImages, hostelFeatures } from "@/content/campus";

export const metadata: Metadata = {
  title: "Campus & Hostel",
  description:
    "Explore campus facilities and residential hostel life at New Vibrant PU College, Moodbidri.",
};

export default function CampusPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus"
        title="Campus & hostel facilities"
        description="A focused residential environment with labs, guided study, and separate hostels for boys and girls."
      />

      <Section title="Campus gallery">
        <div className="grid gap-4 sm:grid-cols-2">
          {campusImages.map((image) => (
            <div key={image.src} className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft" title="Academic facilities">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {academicFeatures.map((item) => (
            <div key={item} className="rounded-xl border border-line bg-surface px-5 py-6">
              <p className="text-sm font-medium leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Hostel facilities">
        <ul className="grid gap-4 sm:grid-cols-2">
          {hostelFeatures.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  );
}
