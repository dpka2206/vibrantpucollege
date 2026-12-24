"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { clamp01, onScrollFrame } from "./scroll";

/** A quote whose words darken one after another as it is scrolled up the screen. */
export function ScrollQuote({ children }: { children: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return onScrollFrame(() => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top / innerHeight;
      el.style.setProperty("--read", String(clamp01((0.82 - top) / 0.42) * (words.length + 1)));
    });
  }, [words.length]);

  return (
    <blockquote ref={ref} className="scroll-quote">
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </blockquote>
  );
}
