"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/Icons";

type Photo = { src: string; caption: string };

export function PhotoGallery({ photos, featured = false }: { photos: readonly Photo[]; featured?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);
  const current = photos[index];
  const control = "flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30";

  return (
    <>
      <ul className={`grid grid-cols-2 gap-4 ${featured ? "md:grid-cols-4" : "md:grid-cols-3 xl:grid-cols-5"}`}>
        {photos.map((photo, i) => (
          <li key={photo.src} className={`rise ${featured && i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <button type="button" onClick={() => { setIndex(i); dialog.current?.showModal(); }} className={`group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-navy-soft text-left shadow-md ${featured && i === 0 ? "min-h-64" : "aspect-[4/3]"}`}>
              <Image src={photo.src} alt="" fill sizes={featured && i === 0 ? "(max-width: 768px) 100vw, 700px" : "(max-width: 768px) 50vw, 340px"} className="object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 to-transparent px-3 pb-2.5 pt-10 text-xs font-bold text-white md:text-sm">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-auto w-[min(64rem,94vw)] bg-transparent backdrop:bg-navy-deep/90"
      >
        <div className="relative aspect-[3/2] max-h-[75dvh] w-full">
          <Image src={current.src} alt={current.caption} fill sizes="94vw" className="rounded-xl object-contain" />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-white">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}><Icon name="arrow" className="h-6 w-6 rotate-180" /></button>
          <p aria-live="polite" className="text-center text-sm font-bold">{current.caption} <span className="font-normal text-white/70">({index + 1} of {photos.length})</span></p>
          <span className="flex gap-2">
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}><Icon name="arrow" className="h-6 w-6" /></button>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={control}><Icon name="close" className="h-6 w-6" /></button>
          </span>
        </div>
      </dialog>
    </>
  );
}
