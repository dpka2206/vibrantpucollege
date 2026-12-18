import type { Metadata } from "next";
import { ContactCards } from "@/components/ContactCards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Contact Us", description: "Phone, email, WhatsApp and campus address of New Vibrant PU College, Moodubidire." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Talk to our admissions team" description="Call, message or visit the campus at Kallabettu, Moodubidire." />
      <Section tone="soft"><ContactCards /></Section>
      <Section>
        <div className="grid gap-6 xl:grid-cols-2">
          <EnquiryForm />
          <iframe title="Map showing New Vibrant PU College" src="https://www.google.com/maps?q=New+Vibrant+PU+College+Kallabettu+Moodubidire&output=embed" className="h-full min-h-96 w-full rounded-2xl border-0 bg-navy-soft" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Section>
    </>
  );
}
