import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FeatureCards } from "@/components/ui/Kit";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { campusPhotos, facilities } from "@/content/campus";

export const metadata: Metadata = { title: "Campus & Facilities", description: "Smart classrooms, laboratories, hostels, safety and green campus at New Vibrant PU College." };

export default function CampusPage() {
  return (
    <>
      <PageHero eyebrow="Campus & Facilities" title="A campus built for focused study" description="A safe, spacious, eco-friendly residential campus at Kallabettu, Moodubidire." />
      <Section title="Campus in Pictures"><PhotoGallery photos={campusPhotos} featured /></Section>
      <Section title="Facilities" tone="soft"><FeatureCards groups={facilities} /></Section>
      <FinalCta />
    </>
  );
}
