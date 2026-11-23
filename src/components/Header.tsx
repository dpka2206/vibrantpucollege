"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { brochureWhatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActiveSection(null);
      return;
    }

    const ids = navLinks
      .map((link) => link.sectionId)
      .filter((id): id is NonNullable<typeof id> => id != null);

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md transition-shadow ${
        compact ? "shadow-sm" : ""
      }`}
    >
      {/* Brand + single CTA — never mixed with section links */}
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-5 md:px-8 ${
          compact ? "py-2.5" : "py-3.5"
        }`}
      >
        <Link href="/" className="flex min-w-0 flex-1 items-center">
          <Image
            src="/images/logo.jpeg"
            alt={`${site.name} logo`}
            width={200}
            height={40}
            className={`h-auto w-auto max-w-[156px] object-contain object-left transition-all sm:max-w-[190px] md:max-w-[220px] ${
              compact ? "h-7 sm:h-8 md:h-9" : "h-8 sm:h-9 md:h-10"
            }`}
            priority
          />
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            href="/admissions"
            variant="primary"
            className="px-3 py-2 text-xs sm:px-4 sm:text-sm md:px-5 md:py-2.5"
          >
            Apply Now
          </Button>
          <button
            type="button"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line text-ink sm:h-10 sm:w-10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`h-0.5 w-full bg-ink transition ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-0.5 w-full bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Lower nav = section links only */}
      <nav className="hidden border-t border-line md:block">
        <div className="mx-auto flex max-w-6xl items-center gap-0.5 overflow-x-auto px-5 md:px-8">
          {navLinks.map((link) => {
            const pathOnly = link.href.replace(/#.*$/, "") || "/";
            const pageActive =
              !onHome &&
              pathOnly !== "/" &&
              (pathname === pathOnly || pathname.startsWith(`${pathOnly}/`));
            const sectionActive = onHome && link.sectionId === activeSection;
            const active = pageActive || sectionActive;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap px-3.5 py-2.5 text-[13px] font-medium tracking-wide transition ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-brand" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-paper"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
              <Button href="/admissions" className="w-full">
                Apply Now
              </Button>
              <Button
                href={brochureWhatsappUrl()}
                variant="secondary"
                className="w-full"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Brochure
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
