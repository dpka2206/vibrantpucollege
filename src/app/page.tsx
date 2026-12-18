import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { FinalCta } from "@/components/FinalCta";
import { Icon, type IconName } from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { PartnerGrid } from "@/components/PartnerGrid";
import { Button } from "@/components/ui/Button";
import { PersonCard, TopperGrid } from "@/components/ui/Kit";
import { Section } from "@/components/ui/Section";
import { eventGroups } from "@/content/events";
import { directors } from "@/content/faculty";
import { principal } from "@/content/leadership";
import { alumni, jeeAdvanced, neet, puc } from "@/content/results";
import { testimonials } from "@/content/testimonials";

const headline = [
  { value: "100%", label: "II PUC 2026 pass result" },
  { value: "388", label: "Distinctions in 2026" },
  { value: "1,300+", label: "Students on campus" },
  { value: "45,000+", label: "Engineers guided by our core faculty" },
];

const exams = ["NEET", "JEE", "K-CET", "NATA", "NDA"];

const scholarshipLinks: { label: string; text: string; href: string; icon: IconName }[] = [
  { label: "Exam Details", text: "Syllabus and pattern", href: "/scholarship#details", icon: "details" },
  { label: "Our Examination Centres", text: "Where to write the exam", href: "/scholarship#centres", icon: "pin" },
  { label: "Important Dates", text: "Registration and exam day", href: "/scholarship#dates", icon: "calendar" },
  { label: "Online Registration", text: "Register on WhatsApp", href: "/scholarship#register", icon: "monitor" },
];

const tiles = [
  { label: "Modern Campus & Infrastructure", text: "Smart classrooms, labs, hostels and a green campus", href: "/campus", image: "/images/campus/aerial.jpg", size: "md:col-span-2 md:row-span-2" },
  { label: "Courses & Combinations Offered", text: "PCMB and PCMC with integrated coaching", href: "/curriculum", image: "/images/campus/chemistry-lab.jpg", size: "" },
  { label: "Events & Campus Life", text: "Vibrant Day, sports and wellness", href: "/events", image: "/images/events/vibrant-day-5.jpg", size: "" },
];

const spotlight = [
  { ...puc.toppers[0], label: "II PUC · State 2nd rank" },
  { ...neet.toppers[0], label: "NEET percentile" },
  { ...jeeAdvanced[0], label: "JEE Advanced category rank" },
  { ...jeeAdvanced[1], label: "JEE Advanced" },
  { ...alumni[2], label: "Computational & Data Science" },
  { ...alumni[9], label: "Medicine" },
];

const moments = eventGroups.flatMap((g) => g.photos);

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-navy-deep gutter pb-28 pt-16 text-white md:min-h-[36rem]">
        <Image src="/images/campus/aerial.jpg" alt="" fill preload sizes="100vw" className="drift -z-30 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/70 to-navy-deep/10" />
        <div className="enter wrap">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-sun" /> Residential PU College · Moodubidire
          </p>
          <h1 className="t-page mt-5 max-w-2xl">
            Where <span className="text-sun">NEET, JEE &amp; CET</span> success stories begin
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base text-white/85 md:text-lg">
            PUC and entrance coaching in one timetable, with hostels, guided study hours and faculty who stay close to every student.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/admissions" variant="sun" className="px-8">Apply Now <Icon name="arrow" /></Button>
            <Button href="/results" variant="ghost" className="px-8">See 2026 results</Button>
          </div>
        </div>
      </section>

      <div className="gutter relative z-10 -mt-16">
        <dl className="enter wrap grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-2xl shadow-navy-deep/25 xl:grid-cols-4">
          {headline.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end bg-white p-4 md:p-6">
              <dt className="mt-1 text-xs font-semibold text-muted md:text-sm">{stat.label}</dt>
              <dd className="t-section tabular-nums text-navy"><CountUp value={stat.value} /></dd>
            </div>
          ))}
        </dl>
      </div>

      <Section eyebrow="Leadership" title="The Board of Directors" description="Six educators who teach, mentor and run the college.">
        <ul className="people-six">
          {directors.map((d) => (
            <PersonCard key={d.id} photo={d.photo} name={d.name} line={d.office} sub={d.degree} />
          ))}
        </ul>
      </Section>

      <Section tone="cream">
        <div className="grid items-center gap-10 xl:grid-cols-2">
          <div className="rise relative aspect-[3/2] overflow-hidden rounded-2xl shadow-2xl shadow-navy-deep/20">
            <Image src={principal.image} alt={principal.name} fill sizes="(max-width: 1280px) 100vw, 700px" className="object-cover" />
          </div>
          <div className="rise">
            <p className="t-eyebrow text-crimson">Principal’s Message</p>
            <blockquote className="t-card mt-4 text-navy-deep md:text-2xl">“{principal.summary}”</blockquote>
            <p className="mt-5 font-extrabold text-navy">{principal.name}</p>
            <p className="text-sm text-muted">{principal.title}</p>
            <div className="mt-6"><Button href="/about#principal">Read the full message</Button></div>
          </div>
        </div>
      </Section>

      <Section tone="navy" eyebrow="One timetable" title="Integrated Curriculum for" description="Board exams and entrance exams are prepared together from day one.">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {exams.map((exam) => (
            <li key={exam} className="rise last:max-md:col-span-2">
              <Link href="/competitive-exams" className="group flex h-28 flex-col md:h-36 justify-between rounded-2xl border border-white/15 bg-white/5 p-4 transition-colors hover:border-sun hover:bg-sun hover:text-navy-deep">
                <Icon name="arrow" className="h-5 w-5 self-end text-sun group-hover:text-navy-deep" />
                <span className="t-section">{exam}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" eyebrow="Rewarding merit" title="Scholarship Exams" description="Scholarships and fee concessions for SSLC toppers, and cash prizes for outstanding PUC performance.">
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {scholarshipLinks.map((item) => (
            <li key={item.href} className="rise">
              <Link href={item.href} className="card card-link group flex h-full flex-col items-start gap-3 p-5">
                <span className="icon-chip"><Icon name={item.icon} className="h-7 w-7" /></span>
                <span>
                  <span className="t-card block text-navy-deep">{item.label}</span>
                  <span className="block text-sm text-muted">{item.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6"><Button href="/scholarship#register" variant="sun" className="px-8">Apply Now <Icon name="arrow" /></Button></div>
      </Section>

      <Section eyebrow="Life at Vibrant" title="Explore the campus">
        <ul className="grid gap-4 md:auto-rows-[15rem] md:grid-cols-3">
          {tiles.map((tile) => (
            <li key={tile.href} className={`rise min-h-60 ${tile.size}`}>
              <Link href={tile.href} className="group relative flex h-full min-h-60 items-end overflow-hidden rounded-2xl bg-navy p-6 text-white">
                <Image src={tile.image} alt="" fill sizes="(max-width: 768px) 100vw, 900px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
                <span className="relative">
                  <span className="t-card block">{tile.label}</span>
                  <span className="mt-1 block text-sm text-white/80">{tile.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" eyebrow="Results 2026" title="Toppers who made it">
        <TopperGrid people={spotlight} />
        <div className="mt-8"><Button href="/results" variant="sun" className="px-8">View all results <Icon name="arrow" /></Button></div>
      </Section>

      <Marquee photos={moments} />

      <Section tone="lilac" eyebrow="Testimonials" title="Hear from our happy students">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((t) => (
            <li key={t.name} className="rise">
              <figure className="card flex h-full flex-col p-6">
                <span aria-hidden className="font-crest text-6xl leading-none text-plum">“</span>
                <blockquote className="flex-1 text-sm leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-4 border-t border-line pt-3 font-extrabold text-navy">{t.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Together" title="Academic Partners"><PartnerGrid /></Section>
      <FinalCta />
    </>
  );
}
