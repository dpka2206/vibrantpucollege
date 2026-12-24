"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { clamp01, onScrollFrame } from "./scroll";

const STEPS = [
  {
    name: "Class",
    title: "Concept + entrance",
    note: "One lesson covers both",
    photo: "/img/classroom.jpg",
    alt: "A full classroom during a lesson",
  },
  {
    name: "Practice",
    title: "Guided study hours",
    note: "Faculty on hand for doubts",
    photo: "/img/lab1.jpg",
    alt: "A teacher guiding students around a table",
  },
  {
    name: "Test",
    title: "Weekly & All India",
    note: "Detailed analysis",
    photo: "/img/lab3.jpg",
    alt: "Students working with microscopes",
  },
  {
    name: "Improve",
    title: "Score improvement",
    note: "Mentoring for every student",
    photo: "/img/ev_ranks.jpg",
    alt: "State rank holders with their awards",
  },
];

/** Full-screen scene that stays in place while scrolling moves through the four steps of the curriculum. */
export function CurriculumStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(
    () =>
      onScrollFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const range = rect.height - innerHeight;
        const p = range > 0 ? clamp01(-rect.top / range) : 0;
        el.style.setProperty("--p", p.toFixed(4));
        setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
      }),
    [],
  );

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    scrollTo({ top: scrollY + rect.top + ((i + 0.5) / STEPS.length) * (rect.height - innerHeight) });
  };

  return (
    <div className="story" ref={ref} style={{ "--steps": STEPS.length } as CSSProperties}>
      <div className="story-pin">
        <div className="story-frame">
          <ol className="story-steps">
            {STEPS.map((step, i) => (
              <li key={step.name} className={i === active ? "on" : undefined}>
                <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => goTo(i)}>
                  {step.name}
                </button>
                <div className="story-more">
                  <div>
                    <b>{step.title}</b>
                    <span>{step.note}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="story-photos">
            {STEPS.map((step, i) => (
              <img key={step.name} src={step.photo} alt={step.alt} className={i <= active ? "shown" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
