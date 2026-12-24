import type { CSSProperties, ReactNode } from "react";

/** Endless sideways scroller. The content is rendered twice so the loop has no gap. */
export function Marquee({ duration, children }: { duration: string; children: ReactNode }) {
  return (
    <div className="marquee" style={{ "--dur": duration } as CSSProperties}>
      <div className="mq-track">
        {children}
        <div className="mq-copy" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
