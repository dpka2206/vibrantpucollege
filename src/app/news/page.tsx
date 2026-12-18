import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { newsPosts } from "@/content/news";

export const metadata: Metadata = { title: "News", description: "News and guides from New Vibrant PU College for students and parents." };

const posts = [...newsPosts].sort((a, b) => b.date.localeCompare(a.date));

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News" title="News & updates" description="Guides and updates for NEET, JEE and CET aspirants." />
      <Section tone="soft">
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/news/${post.slug}`} className="group flex h-full flex-col overflow-hidden card card-link">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <time dateTime={post.date} className="text-xs font-extrabold uppercase tracking-wide text-crimson">
                    {new Date(post.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h2 className="t-card mt-2  text-navy-deep">{post.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <span className="mt-4 text-sm font-bold text-navy underline underline-offset-4">Read more</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
