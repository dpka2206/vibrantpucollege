"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { outcomes } from "@/content/stats";
import { Section } from "@/components/ui/Section";

function useCountUp(target: number, enabled: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled, target]);

  return value;
}

function StatItem({
  value,
  suffix,
  label,
  visible,
}: {
  value: number;
  suffix: string;
  label: string;
  visible: boolean;
}) {
  const count = useCountUp(value, visible);
  return (
    <div className="px-2 text-center md:px-4 md:text-left">
      <p className="font-display text-4xl font-semibold text-brand md:text-5xl">
        {count.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-2 text-sm tracking-wide text-muted uppercase">{label}</p>
    </div>
  );
}

export function Outcomes() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Section
      id="outcomes"
      tone="soft"
      eyebrow="Outcomes"
      title="Board, NEET and JEE outcomes"
      description="Two decades of competitive exam coaching — doctors, engineers, and board toppers prepared at New Vibrant PU College."
    >
      <div
        ref={ref}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0"
      >
        {outcomes.map((item, index) => (
          <div
            key={item.label}
            className={index > 0 ? "lg:border-l lg:border-brand/20 lg:pl-6" : ""}
          >
            <StatItem
              value={item.value}
              suffix={item.suffix}
              label={item.label}
              visible={visible}
            />
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-3 gap-2 md:gap-3">
        {[
          { src: "/images/campus/campus-1.jpg", alt: "Vibrant PU campus building" },
          { src: "/images/gallery/g3.jpg", alt: "Campus life at Vibrant" },
          { src: "/images/gallery/g5.jpg", alt: "Students on campus" },
        ].map((image) => (
          <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition duration-500 hover:scale-105"
              sizes="(max-width: 768px) 33vw, 20vw"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
