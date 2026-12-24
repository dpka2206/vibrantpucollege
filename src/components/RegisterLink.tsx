"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** Goes to the scholarship form and, when already on that page, puts the cursor in the first field. */
export function RegisterLink({ className, children }: { className: string; children: ReactNode }) {
  const focusForm = () => {
    setTimeout(() => document.querySelector<HTMLInputElement>("#register input")?.focus({ preventScroll: true }), 600);
  };
  return (
    <Link className={className} href="/scholarship#register" onClick={focusForm}>
      {children}
    </Link>
  );
}
