import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses enquiry and website information.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we handle personal information shared through enquiries and this website."
      />

      <Section tone="paper">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-muted md:text-base">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Information we collect</h2>
            <p className="mt-3">
              When you contact admissions, submit an enquiry form, or message us on WhatsApp, we may
              collect your name, phone number, email address, academic interests, and any details you
              choose to share about the student.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">How we use information</h2>
            <p className="mt-3">
              We use enquiry details only to respond to admissions questions, share brochures or
              counselling information, and follow up on campus visits. We do not sell personal
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Contact</h2>
            <p className="mt-3">
              For privacy-related questions, write to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
                {site.email}
              </a>{" "}
              or call admissions at {site.phones[0].number}.
            </p>
          </div>

          <p className="text-xs text-muted">Last updated: March 2026</p>
        </div>
      </Section>
    </>
  );
}
