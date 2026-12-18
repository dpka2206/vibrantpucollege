"use client";

import { useEffect, useRef } from "react";

/** Counts to the number in `value` when scrolled into view. Server output is the final value. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const digits = value.replace(/[^0-9]/g, "");
    const target = Number(digits);
    const suffix = value.replace(/[0-9,]/g, "");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        const current = Math.round(target * (1 - (1 - t) ** 3));
        node.textContent = t === 1 ? value : current.toLocaleString("en-IN") + suffix;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
