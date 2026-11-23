"use client";

import Image from "next/image";
import Link from "next/link";
import { newsPosts } from "@/content/news";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function LatestNews() {
  return (
    <Section
      tone="paper"
      eyebrow="Latest"
      title="News & updates"
      description="Guides and updates for students and parents exploring PU and competitive pathways."
    >
      <div className="grid gap-5 md:grid-cols-3 md:gap-6">
        {newsPosts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 80}>
            <Link href={`/news/${post.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden border border-line p-0">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <p className="text-xs tracking-wide text-muted uppercase">
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <h3 className="font-display mt-3 text-xl leading-snug font-semibold text-ink transition group-hover:text-brand">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
