"use client";

import { useEffect, useState, type ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  gap?: string;
  pauseOnHover?: boolean;
};

export function Marquee({
  children,
  className = "",
  duration = 40,
  gap = "2.5rem",
  pauseOnHover = true,
}: MarqueeProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (reducedMotion) {
    return (
      <div
        className={`flex flex-wrap items-stretch justify-center overflow-hidden ${className}`}
        style={{ gap }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`marquee group relative overflow-hidden ${className}`}
      style={{ ["--marquee-duration" as string]: `${duration}s`, ["--marquee-gap" as string]: gap }}
    >
      <div
        className={`marquee-track flex w-max items-stretch ${
          pauseOnHover ? "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]" : ""
        }`}
      >
        <div className="marquee-group flex shrink-0 items-stretch" style={{ gap }} aria-hidden={false}>
          {children}
        </div>
        <div className="marquee-group flex shrink-0 items-stretch" style={{ gap }} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
