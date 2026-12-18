import type { Metadata } from "next";
import { ContactCards } from "@/components/ContactCards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Apply Now", description: "Apply to New Vibrant PU College for PCMB or PCMC with integrated NEET, JEE and CET coaching." };

const steps = [
  { title: "Send your enquiry", text: "Share student details and course interest using the form or WhatsApp." },
  { title: "Talk to admissions", text: "Discuss the PUC combination and integrated coaching track." },
  { title: "Visit the campus", text: "Come to Kallabettu for counselling with directors and faculty." },
  { title: "Confirm your seat", text: "Complete admission formalities and hostel allotment if required." },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero eyebrow="Apply Now" title="Begin your Vibrant journey" description="Admission to PCMB and PCMC with integrated NEET, JEE and CET coaching." />
      <Section tone="soft">
        <div className="grid items-start gap-10 xl:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="t-section text-navy-deep">How admissions work</h2>
            <ol className="mt-6">
              {steps.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:left-5 [&:not(:last-child)]:before:top-10 [&:not(:last-child)]:before:h-full [&:not(:last-child)]:before:w-0.5 [&:not(:last-child)]:before:bg-navy/20">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-extrabold text-sun">{i + 1}</span>
                  <div>
                    <h3 className="t-card ">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <EnquiryForm />
        </div>
      </Section>
      <Section title="Prefer to talk?"><ContactCards /></Section>
    </>
  );
}
