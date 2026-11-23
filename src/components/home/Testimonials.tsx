"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { parentVoices } from "@/content/parents";
import { testimonials } from "@/content/testimonials";
import { Section } from "@/components/ui/Section";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = testimonials[index];

  const go = useCallback((next: number) => {
    setIndex((next + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => go(index + 1), 5000);
    return () => window.clearInterval(id);
  }, [go, index, paused, reduceMotion]);

  return (
    <Section
      id="voices"
      tone="surface"
      eyebrow="Voices"
      title="What students and parents say"
      description="First-hand experiences from Vibrantians and the families who trust the residential system."
    >
      <div
        className="mx-auto max-w-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="card-surface relative overflow-hidden border border-line bg-surface px-6 py-10 text-center md:px-12 md:py-12">
          <p
            className="font-display text-6xl leading-none text-brand/30 select-none"
            aria-hidden
          >
            “
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <blockquote className="font-display -mt-6 text-2xl leading-snug text-ink md:text-3xl">
                {active.quote}
              </blockquote>
              <p className="mt-8 text-sm font-semibold text-brand">{active.name}</p>
              <p className="text-sm text-muted">{active.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            className="text-sm font-medium text-muted transition hover:text-brand"
            onClick={() => go(index - 1)}
          >
            ←
          </button>
          <div className="flex items-center gap-2 rounded-full bg-ink/5 px-3 py-2">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2 w-2 rounded-full transition ${
                  i === index ? "scale-110 bg-brand" : "bg-line hover:bg-muted/40"
                }`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            className="text-sm font-medium text-muted transition hover:text-brand"
            onClick={() => go(index + 1)}
          >
            →
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {parentVoices.map((item) => (
          <article key={item.name} className="border border-line bg-surface p-5">
            <p className="text-sm leading-relaxed text-ink">“{item.quote}”</p>
            <footer className="mt-4">
              <p className="text-sm font-semibold text-brand">{item.name}</p>
              <p className="text-xs text-muted">{item.role}</p>
            </footer>
          </article>
        ))}
      </div>
    </Section>
  );
}
