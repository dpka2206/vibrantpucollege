"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { Icon } from "@/components/Icons";
import { navLinks } from "@/content/site";

function NavList({ pathname }: { pathname: string }) {
  return (
    <ul>
      {navLinks.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`my-0.5 flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold leading-snug transition-all ${active ? "bg-sun text-navy-deep shadow-lg shadow-black/20" : "text-white/80 hover:translate-x-1 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon name={link.icon} className={`h-5 w-5 ${active ? "text-navy-deep" : "text-sun"}`} />
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveNavList() {
  return <NavList pathname={usePathname()} />;
}

export function NavMenu() {
  return (
    <nav aria-label="Main">
      <Suspense fallback={<NavList pathname="" />}>
        <ActiveNavList />
      </Suspense>
      <Link href="/admissions" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sun px-3 font-bold text-navy-deep transition-colors hover:bg-sun-deep">
        <Icon name="apply" /> Apply Now
      </Link>
    </nav>
  );
}

/** Mobile menu built on <dialog> for focus trapping and Escape handling. */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => ref.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} aria-label="Open menu" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-navy lg:hidden">
        <Icon name="menu" className="h-6 w-6" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === ref.current || target.closest("a")) ref.current?.close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] overflow-y-auto bg-navy-deep text-white backdrop:bg-navy-deep/60"
      >
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display px-2 text-lg font-bold text-white">Menu</span>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center">
              <Icon name="close" />
            </button>
          </div>
          <NavMenu />
        </div>
      </dialog>
    </>
  );
}
