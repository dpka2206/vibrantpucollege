import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { newsPosts } from "@/content/news";

export const metadata: Metadata = {
  title: "News",
  description: "News and guides from New Vibrant PU College for students and parents.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="News & updates"
        description="Guides and updates for PU aspirants, NEET, JEE and CET pathways."
      />
      <Section>
        <div className="space-y-4">
          {newsPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}`}
              className="block rounded-xl border border-line bg-surface p-6 transition hover:shadow-md"
            >
              <p className="text-xs tracking-wide text-muted uppercase">
                {new Date(post.date).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
