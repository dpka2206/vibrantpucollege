import type { ReactNode } from "react";
import { Dock } from "@/components/Dock";
import { Reveal } from "@/components/Reveal";

// A template remounts on every page change, so these pick up the new page's sections.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Reveal />
      <Dock />
    </>
  );
}
