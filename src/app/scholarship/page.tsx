import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon, type IconName } from "@/components/Icons";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Scholarship Exam", description: "Register for the New Vibrant PU College scholarship exam." };

const info: { id: string; title: string; text: string; icon: IconName }[] = [
  { id: "details", title: "Exam Details", text: "Syllabus and pattern will be published here.", icon: "details" },
  { id: "centres", title: "Our Examination Centres", text: "The list of examination centres will be published here.", icon: "pin" },
  { id: "dates", title: "Important Dates", text: "Registration and exam dates will be announced here.", icon: "calendar" },
];

const rewards = ["Scholarships and fee concessions for SSLC toppers", "Cash prizes for outstanding I PUC performance", "Cash prizes for outstanding II PUC performance"];

export default function ScholarshipPage() {
  return (
    <>
      <PageHero eyebrow="Scholarship Exams" title="Scholarship Exam" description="Merit is rewarded at Vibrant. Register your interest and our team will share the details." />
      <Section tone="soft">
        <ul className="grid gap-4 md:grid-cols-3">
          {info.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-28 rounded-2xl bg-white p-6 card target:ring-4 target:ring-sun">
              <span className="icon-chip"><Icon name={item.icon} className="h-6 w-6" /></span>
              <h2 className="t-card mt-4  text-navy-deep">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
              <div className="mt-4"><Button href={whatsappUrl(`Hello, please share the scholarship exam ${item.title.toLowerCase()} for ${site.name}.`)} target="_blank" rel="noopener noreferrer" variant="secondary" >Ask on WhatsApp</Button></div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="register" tone="navy">
        <div className="grid items-center gap-10 xl:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sun">Online Registration</p>
            <h2 className="t-section mt-3">Register for the scholarship exam</h2>
            <ul className="mt-6 space-y-3">
              {rewards.map((reward) => (
                <li key={reward} className="flex gap-3 text-white/90"><Icon name="check" className="mt-1 h-5 w-5 text-sun" />{reward}</li>
              ))}
            </ul>
          </div>
          <EnquiryForm purpose="Scholarship exam registration" />
        </div>
      </Section>
    </>
  );
}
