import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact New Vibrant PU College, Kallabettu Moodbidri — phone, email, WhatsApp and campus address.",
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    "New Vibrant PU College Kallabettu Moodbidri Mangalore",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach the admissions team"
        description="Visit campus, call us, or send an enquiry on WhatsApp."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-display text-2xl font-semibold">Campus address</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{site.address.full}</p>
              <div className="mt-5 space-y-2 text-sm">
                {site.phones.map((phone) => (
                  <p key={phone.number}>
                    <span className="text-muted">Admissions · </span>
                    <a href={phone.href} className="font-medium text-brand hover:underline">
                      {phone.number}
                    </a>
                  </p>
                ))}
                <p>
                  <span className="text-muted">Email · </span>
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-brand hover:underline"
                  >
                    {site.email}
                  </a>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={site.phones[0].href}>Call now</Button>
                <Button
                  href={whatsappUrl()}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-line">
              <iframe
                title="New Vibrant PU College location map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <EnquiryForm />
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
