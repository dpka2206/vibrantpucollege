import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply to New Vibrant PU College — enquire about Vistaara, Akanksha and Medical Excel admissions.",
};

const steps = [
  "Share student details and course interest via the enquiry form or WhatsApp.",
  "Speak with our admissions team about PUC combination and integrated coaching track.",
  "Visit campus at Kallabettu, Moodbidri for counselling with directors and faculty.",
  "Complete admission formalities and hostel allotment if required.",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin your Vibrant journey"
        description="Trust comes from results. Our team has produced phenomenal outcomes consistently over two decades."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold">How admissions work</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-muted">{step}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-xl border border-line bg-brand-soft/60 p-6">
              <p className="text-sm font-semibold text-brand-deep">Talk to admissions</p>
              <div className="mt-3 space-y-2 text-sm text-ink">
                {site.phones.map((phone) => (
                  <p key={phone.number}>
                    <a href={phone.href} className="hover:underline">
                      {phone.number}
                    </a>
                  </p>
                ))}
                <p>
                  <a href={`mailto:${site.email}`} className="hover:underline">
                    {site.email}
                  </a>
                </p>
                <p className="text-muted">{site.address.full}</p>
              </div>
            </div>
          </div>

          <EnquiryForm />
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
