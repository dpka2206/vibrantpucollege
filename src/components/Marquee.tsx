"use client";

import Image from "next/image";
import { useState } from "react";

export function Marquee({ photos }: { photos: readonly { src: string; caption: string }[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Campus moments" className="bg-white py-6">
      <div tabIndex={0} className="overflow-x-auto motion-safe:overflow-hidden">
        <div className="marquee flex w-max" style={paused ? { animationPlayState: "paused" } : undefined}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy} className={`flex gap-4 pr-4 ${copy ? "motion-reduce:hidden" : ""}`}>
              {photos.map((photo) => (
                <li key={photo.src} className="relative h-44 w-64 overflow-hidden rounded-2xl md:h-56 md:w-80">
                  <Image src={photo.src} alt={photo.caption} fill sizes="320px" className="object-cover" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="mt-3 text-center motion-reduce:hidden">
        <button type="button" aria-pressed={paused} onClick={() => setPaused((v) => !v)} className="min-h-11 rounded-full border border-line px-5 text-sm font-bold text-navy hover:border-navy">
          {paused ? "Play slideshow" : "Pause slideshow"}
        </button>
      </div>
    </section>
  );
}
