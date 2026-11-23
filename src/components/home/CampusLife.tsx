import Image from "next/image";
import Link from "next/link";
import { hostelFeatures } from "@/content/campus";
import { dayInLife } from "@/content/dayInLife";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const mosaic = [
  { src: "/images/campus/about.jpg", alt: "Aerial view of Vibrant PU campus" },
  { src: "/images/gallery/g1.jpg", alt: "Campus celebration" },
  { src: "/images/gallery/g2.jpg", alt: "Students on campus" },
  { src: "/images/gallery/g7.jpg", alt: "Residential campus life" },
];

export function CampusLife() {
  return (
    <Section
      id="campus-life"
      tone="paper"
      eyebrow="Life of a Vibrantian"
      title="A residential day built for focus"
      description="Classroom teaching, guided study, weekly tests, SIP support, and hostel care — on one campus."
    >
      <Reveal>
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {dayInLife.map((item) => (
            <div
              key={item.title}
              className="border-t border-brand/20 pt-3"
              title={item.detail}
            >
              <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
                {item.time}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="grid grid-cols-2 gap-2">
            {mosaic.map((image) => (
              <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 22vw"
                />
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Hostel facilities
          </p>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {hostelFeatures.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-snug text-ink">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/campus"
            className="mt-6 inline-flex text-sm font-semibold text-brand hover:underline"
          >
            Explore campus & hostel →
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
