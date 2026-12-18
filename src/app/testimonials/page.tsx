import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = { title: "Testimonials", description: "What students say about learning with Vibrant." };

const trusteeVoices = [
  { name: "Dr. S. N. Venkatesh Nayak", role: "President", quote: "Education must nurture curiosity, discipline and purpose." },
  { name: "Mr. Subhash Kashyap Jha", role: "Secretary", quote: "Problem-solving ability and conceptual clarity empower students to confidently face competitive examinations." },
  { name: "Mr. Chandrashekara Raje Urs", role: "Trustee", quote: "A strong foundation in chemistry builds analytical ability essential for NEET, JEE and other national-level examinations." },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="Hear from our students" />
      <Section tone="lilac">
        <ul className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-xl bg-white p-6">
                <span aria-hidden className="font-display text-5xl leading-none text-plum">“</span>
                <blockquote className="flex-1 text-sm leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-4 border-t border-line pt-3 text-sm font-bold text-navy">{t.name}<span className="font-normal text-muted"> · {t.role}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Our educators" title="In our trustees’ words" tone="navy">
        <ul className="grid gap-5 md:grid-cols-3">
          {trusteeVoices.map((v) => (
            <li key={v.name} className="rise">
              <figure className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-6">
                <blockquote className="font-display flex-1 text-xl font-bold leading-snug">“{v.quote}”</blockquote>
                <figcaption className="mt-5 text-sm"><span className="block font-extrabold text-sun">{v.name}</span><span className="text-white/75">{v.role}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
