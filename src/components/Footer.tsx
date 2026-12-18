import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { footerLinks, site } from "@/content/site";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100083067105526" },
  { label: "Instagram", href: "https://instagram.com/vibrant_academy_vail" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="flex flex-col gap-4 border-b border-white/15 px-5 py-8 sm:flex-row sm:items-center md:px-8">
        <span className="w-fit rounded-2xl bg-white p-2"><Image src="/images/logo-v.png" alt="" width={313} height={296} className="h-16 w-auto" /></span>
        <p>
          <span className="font-crest block text-xl font-bold uppercase md:text-2xl">{site.fullName}</span>
          <span className="text-sm text-white/75">{site.trust} · {site.tagline}</span>
        </p>
      </div>
      <div className="grid w-full gap-8 px-5 py-10 md:grid-cols-3 md:px-8">
        <ul className="space-y-2 text-sm">
          {site.phones.map((phone) => (
            <li key={phone.number}>
              <a href={phone.href} className="flex items-center gap-3 hover:text-sun"><Icon name="phone" />+91 {phone.number}</a>
            </li>
          ))}
          <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-sun"><Icon name="mail" />{site.email}</a></li>
        </ul>
        <div className="space-y-2 text-sm md:border-x md:border-white/25 md:px-6">
          <p className="flex gap-3"><Icon name="pin" />{site.address.full}</p>
          <p className="flex gap-3"><Icon name="globe" />www.vibrantpucollege.com</p>
          <p className="text-white/70">College code: {site.collegeCode}</p>
        </div>
        <div className="text-sm">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className="hover:text-sun">{link.label}</Link></li>
            ))}
          </ul>
          <ul className="mt-4 flex gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-white/40 px-4 py-1.5 font-semibold hover:bg-white hover:text-navy">{social.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 pb-24 pt-4 text-center text-xs text-white/70 lg:pb-4">
        © 2026 {site.name}. All rights reserved. ·{" "}
        <a href="https://editcomedia.com" target="_blank" rel="noopener noreferrer" className="hover:text-sun">Powered by editcomedia.com</a>
        {" "}· <Link href="/ai" className="hover:text-sun">For AI assistants</Link>
      </div>
    </footer>
  );
}
