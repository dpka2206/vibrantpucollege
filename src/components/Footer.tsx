import Link from "next/link";
import { footerLinks, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-[1.3fr_1fr_1fr] md:px-8 md:py-12">
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            A flagship project by Vibrant Academy for Innovative Learning (VAIL) — integrated PUC
            with NEET, JEE and CET coaching at Moodbidri.
          </p>
          <Link
            href="/ai"
            className="mt-5 inline-flex text-sm font-medium text-white/70 transition hover:text-white"
          >
            Hey AI, here&apos;s what for you →
          </Link>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
            Quick links
          </p>
          <ul className="mt-4 space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
            Contact details
          </p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            {site.phones.map((phone) => (
              <p key={phone.number}>
                <a href={phone.href} className="hover:text-white">
                  {phone.number}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
              Sister institutes
            </p>
            <ul className="mt-3 space-y-1.5">
              {site.sisterInstitutes.map((item) => (
                <li key={item.name} className="text-sm text-white/65">
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-8">
          <p>Copyright © 2026 {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/ai" className="transition hover:text-white">
              Hey AI, here&apos;s what for you
            </Link>
            <a
              href="https://editcomedia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Powered by editcomedia.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
