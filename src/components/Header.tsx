"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";
import { ChevronDownIcon } from "./icons";
import { onScrollFrame } from "./scroll";

const canHover = () => matchMedia("(hover:hover) and (min-width:981px)").matches;

export function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [floating, setFloating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // The hero uses --top to fill exactly the rest of the first screen.
  useEffect(() => {
    const setTop = () => {
      const header = ref.current;
      const notice = header?.previousElementSibling as HTMLElement | null;
      document.documentElement.style.setProperty("--top", `${(header?.offsetHeight ?? 0) + (notice?.offsetHeight ?? 0)}px`);
    };
    setTop();
    addEventListener("resize", setTop);
    return () => removeEventListener("resize", setTop);
  }, []);

  // Once the page moves, the header lifts off into a floating bar.
  useEffect(() => onScrollFrame(() => setFloating(scrollY > 60)), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".dd")) setOpenGroup(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenGroup(null);
      setMenuOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      clearTimeout(closeTimer.current);
    };
  }, []);

  const closeAll = () => {
    setOpenGroup(null);
    setMenuOpen(false);
  };

  return (
    <header ref={ref} className={`hdr${floating ? " float" : ""}${menuOpen ? " mopen" : ""}`}>
      <div className="hdr-in">
        <Link className="brand" href="/" aria-label="New Vibrant PU College home" onClick={closeAll}>
          <img src="/img/logo.png" alt="" />
          <span>
            <b>New Vibrant PU College</b>
            <small>Moodubidire · Code SS0363</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => {
            if (!("items" in item)) {
              return (
                <Link key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={closeAll}>
                  {item.label}
                </Link>
              );
            }
            const open = openGroup === item.label;
            return (
              <div
                key={item.label}
                className={open ? "dd open" : "dd"}
                onMouseEnter={() => {
                  if (!canHover()) return;
                  clearTimeout(closeTimer.current);
                  setOpenGroup(item.label);
                }}
                onMouseLeave={() => {
                  if (canHover()) closeTimer.current = setTimeout(() => setOpenGroup(null), 160);
                }}
              >
                <button type="button" aria-expanded={open} onClick={() => setOpenGroup(open ? null : item.label)}>
                  {item.label}
                  <ChevronDownIcon />
                </button>
                <div className="menu">
                  {item.items.map((link) => (
                    <Link key={link.href} href={link.href} onClick={closeAll}>
                      {link.label}
                      <small>{link.note}</small>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <Link className="btn btn-sun m-apply" href="/scholarship#register" onClick={closeAll}>
            Apply now
          </Link>
        </nav>
        <Link className="btn btn-sun hdr-cta" href="/scholarship#register">
          Apply now
        </Link>
        <button className="burger" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
