"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { onScrollFrame } from "./scroll";

type Section = { id: string; label: string };

/** Floating "on this page" bar, built from the sections marked with data-dock. */
export function Dock() {
  const [sections, setSections] = useState<Section[]>([]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [hidden, setHidden] = useState(true);
  const [booting, setBooting] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-dock]")];
    const footer = document.querySelector("footer");
    const update = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      let current = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.4) current = i;
      });
      setActive(current);
      // Stay visible while reading; step aside only for the first screen and the footer.
      setHidden(y < 240 || (footer?.getBoundingClientRect().top ?? Infinity) < innerHeight - 40);
    };
    const stop = onScrollFrame(update);
    const frame = requestAnimationFrame(() => setSections(els.map((el) => ({ id: el.id, label: el.dataset.dock ?? "" }))));
    const boot = setTimeout(() => setBooting(false), 500);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      clearTimeout(boot);
    };
  }, []);

  const target = hovered ?? active;
  const moveBlob = useCallback(() => {
    const link = track.current?.querySelectorAll("a")[target];
    if (!link || !blob.current) return;
    blob.current.style.width = `${link.offsetWidth}px`;
    blob.current.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [target]);

  useEffect(() => {
    moveBlob();
    addEventListener("resize", moveBlob);
    return () => removeEventListener("resize", moveBlob);
  }, [moveBlob, sections]);

  // On small screens the bar scrolls sideways: keep the active link visible.
  useEffect(() => {
    const el = track.current;
    const link = el?.querySelectorAll("a")[active];
    if (!el || !link) return;
    const left = link.offsetLeft;
    if (left < el.scrollLeft || left + link.offsetWidth > el.scrollLeft + el.clientWidth) {
      el.scrollTo({ left: left - el.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
    }
  }, [active, sections]);

  if (sections.length < 2) return null;

  return (
    <nav className={`dock${booting ? " boot" : ""}${hidden ? " hide" : ""}`} aria-label="On this page">
      <div className="dock-in">
        <div
          ref={track}
          className={hovered === null ? "dock-track" : "dock-track hovering"}
          onMouseLeave={() => setHovered(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHovered(null);
          }}
        >
          <span ref={blob} className="dock-blob" aria-hidden="true" />
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={[i === active && "on", i === hovered && "under"].filter(Boolean).join(" ")}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onClick={() => {
                setHovered(null);
                setActive(i);
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <span ref={progress} className="dock-progress" aria-hidden="true" />
    </nav>
  );
}
