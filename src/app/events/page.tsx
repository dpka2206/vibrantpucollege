import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { PhotoGallery } from "@/components/PhotoGallery";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { eventGroups } from "@/content/events";

export const metadata: Metadata = { title: "Events", description: "Vibrant Day, sports, cultural and national celebrations at New Vibrant PU College." };

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="Events & campus life" description="Celebrations, sports, wellness and career programmes through the year." />
      {eventGroups.map((group, i) => (
        <Section key={group.title} title={group.title} tone={i % 2 ? "soft" : "surface"}>
          <PhotoGallery photos={group.photos} />
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
