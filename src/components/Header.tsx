import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { MobileMenu } from "@/components/shell/Nav";
import { site } from "@/content/site";

export function Header() {
  return (
    <>
      <aside aria-label="Announcement" className="bg-crimson px-4 py-1.5 text-center text-xs font-semibold text-white">
        Admissions<span className="max-sm:hidden"> and scholarship exam enquiries</span> are open.{" "}
        <Link href="/admissions" className="font-bold text-sun underline underline-offset-2">Apply now</Link>
      </aside>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/95 px-3 shadow-[0_6px_24px_-18px_rgba(8,42,99,0.5)] backdrop-blur md:px-5 lg:h-20">
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image src="/images/logo-v.png" alt="Vibrant Moodubidire" width={313} height={296} preload className="h-12 w-auto lg:h-16" />
        </Link>
        <div className="min-w-0 flex-1 border-l-2 border-sun pl-3">
          <p className="font-crest text-[13px] font-bold uppercase leading-tight text-navy-deep sm:text-lg xl:text-2xl">{site.fullName}</p>
          <p className="hidden truncate text-xs font-semibold text-muted sm:block xl:text-sm">{site.trust} · Kallabettu, Moodubidire – 574197</p>
        </div>
        <a href={site.phones[0].href} className="hidden min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-bold text-navy transition-colors hover:border-navy md:flex">
          <Icon name="phone" className="h-4 w-4" />{site.phones[0].number}
        </a>
        <Link href="/admissions" className="hidden min-h-11 items-center gap-2 rounded-full bg-sun px-5 text-sm font-extrabold text-navy-deep transition-colors hover:bg-sun-deep sm:flex">
          Apply Now <Icon name="arrow" className="h-4 w-4" />
        </Link>
        <MobileMenu />
      </header>
    </>
  );
}
