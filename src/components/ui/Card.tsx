"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article";
};

export function Card({ children, className = "", hover = true, as = "div" }: CardProps) {
  const reduceMotion = useReducedMotion();
  const Comp = motion[as];

  return (
    <Comp
      className={`card-surface overflow-hidden bg-surface ${className}`}
      whileHover={
        hover && !reduceMotion
          ? { y: -6, boxShadow: "var(--shadow-card-hover)" }
          : undefined
      }
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    >
      {children}
    </Comp>
  );
}
