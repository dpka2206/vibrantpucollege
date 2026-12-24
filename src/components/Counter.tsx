"use client";

import { useEffect, useRef } from "react";

type Props = { end: number; suffix?: string };

const DURATION = 1400;

/** Counts up to `end` when it scrolls into view. The real number is in the HTML, so it works without JavaScript. */
export function Counter({ end, suffix = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const decimals = String(end).split(".")[1]?.length ?? 0;
  const format = (n: number) => n.toFixed(decimals) + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (n: number) => {
      el.textContent = n.toFixed(decimals) + suffix;
    };
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, Math.max(0, now - start) / DURATION);
          show(end * (1 - Math.pow(1 - p, 4)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(end);
    };
  }, [end, suffix, decimals]);

  return <b ref={ref}>{format(end)}</b>;
}
