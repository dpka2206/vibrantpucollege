import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { PartnerGrid } from "@/components/PartnerGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Academic Partners", description: "Academic partner colleges of New Vibrant PU College." };

export default function PartnersPage() {
  return (
    <>
      <PageHero eyebrow="Academic Partners" title="Our academic partners" />
      <Section><PartnerGrid /></Section>
      <FinalCta />
    </>
  );
}
