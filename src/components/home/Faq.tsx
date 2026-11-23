"use client";

import Image from "next/image";
import { useState } from "react";
import { faqs } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <Section
      id="faq"
      tone="soft"
      eyebrow="FAQ"
      title="Questions parents ask before joining"
      description="Admissions, hostel, Vistaara vs Akanksha, and how the integrated system works."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden lg:sticky lg:top-28">
            <Image
              src="/images/gallery/g4.jpg"
              alt="Parents and students at New Vibrant PU College"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 35vw"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="divide-y divide-brand/15 border-y border-brand/15">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span className="font-display text-lg font-semibold text-ink md:text-xl">
                      {item.question}
                    </span>
                    <span className="text-brand" aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-muted md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
