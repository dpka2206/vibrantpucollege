"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { brochureWhatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="relative isolate min-h-[calc(100svh-6.5rem)] overflow-hidden text-white md:min-h-[calc(100svh-7.5rem)]">
      <Image
        src="/images/campus/about.jpg"
        alt="Aerial view of New Vibrant PU College campus at Moodbidri"
        fill
        priority
        className="scale-105 object-cover object-[center_35%]"
        sizes="100vw"
      />

      {!reduceMotion && (
        <video
          className="absolute inset-0 h-full w-full scale-105 object-cover object-[center_35%]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/campus/about.jpg"
          aria-hidden
        >
          <source src="/videos/hero-campus.mp4" type="video/mp4" />
        </video>
      )}

      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(115deg, rgba(8,92,59,0.78) 0%, rgba(13,47,92,0.55) 38%, rgba(13,47,92,0.18) 62%, transparent 80%),
            linear-gradient(to top, rgba(13,47,92,0.72) 0%, rgba(8,92,59,0.22) 42%, transparent 68%)
          `,
        }}
      />
      <div className="relative mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-6xl flex-col justify-end px-5 pb-12 pt-16 md:min-h-[calc(100svh-7.5rem)] md:px-8 md:pb-16">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-xs font-semibold tracking-[0.24em] text-white/80 uppercase">
            Residential PU · Integrated NEET · JEE · CET
          </p>
          <h1 className="animate-fade-up animate-delay-1 font-display mt-3 text-4xl leading-[1.05] font-semibold md:text-6xl lg:text-[4.25rem]">
            {site.name}
          </h1>
          <p className="animate-fade-up animate-delay-2 mt-4 text-lg text-white/95 md:text-xl">
            {site.tagline}
          </p>
          <div className="animate-fade-up animate-delay-3 mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Button href="/admissions" variant="onDark" className="w-full sm:w-auto sm:min-w-[140px]">
              Apply Now
            </Button>
            <Button
              href={brochureWhatsappUrl()}
              variant="ghost"
              className="w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
