"use client";

import Image from "next/image";
import Link from "next/link";
import { highlights } from "@/content/highlights";
import { Carousel, CarouselSlide } from "@/components/ui/Carousel";
import { Section } from "@/components/ui/Section";

export function Highlights() {
  return (
    <Section
      id="highlights"
      tone="surface"
      eyebrow="Student achievements"
      title="Named ranks and pathway results"
      description="Board ranks, JEE district toppers, and competitive pathway outcomes parents look for when choosing a residential PU college."
      className="overflow-hidden"
    >
      <Carousel
        autoplay
        autoplayDelay={4800}
        showDots
        showArrows
        tone="light"
        options={{ align: "start", containScroll: false }}
        containerClassName="-ml-4 md:-ml-5"
      >
        {highlights.map((item) => (
          <CarouselSlide
            key={`${item.student}-${item.title}`}
            className="basis-[min(86vw,680px)] pl-4 md:pl-5"
          >
            <article className="card-surface grid overflow-hidden border border-line bg-surface md:min-h-[320px] md:grid-cols-2">
              <div className="relative aspect-[16/11] md:aspect-auto md:min-h-[320px]">
                <Image
                  src={item.image}
                  alt={item.student}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 86vw, 340px"
                />
                <span className="absolute top-4 left-4 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <h3 className="font-display text-2xl leading-snug font-semibold text-ink md:text-[1.65rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
                  {item.detail}
                </p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-brand">{item.student}</p>
                  <p className="text-xs text-muted">{item.meta}</p>
                </div>
              </div>
            </article>
          </CarouselSlide>
        ))}
      </Carousel>

      <div className="mt-8 flex justify-start">
        <Link
          href="/results"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-deep"
        >
          View all results
          <span aria-hidden>→</span>
        </Link>
      </div>
    </Section>
  );
}
