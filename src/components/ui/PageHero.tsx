import Image from "next/image";
import Link from "next/link";

type PageHeroProps = { title: string; description?: string; eyebrow?: string };

export function PageHero({ title, description, eyebrow }: PageHeroProps) {
  return (
    <div className="relative isolate flex min-h-[15rem] items-end overflow-hidden bg-navy-deep gutter py-10 text-white md:min-h-[19rem]">
      <Image src="/images/campus/aerial.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy/30" />
      <div className="enter wrap">
        <p className="t-eyebrow text-white/70">
          <Link href="/" className="hover:text-sun">Home</Link>
          {eyebrow && <span className="text-sun"> / {eyebrow}</span>}
        </p>
        <h1 className="t-page mt-3 max-w-3xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/85 md:text-lg">{description}</p>}
      </div>
    </div>
  );
}
