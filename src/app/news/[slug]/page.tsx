import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getNewsPost, newsPosts } from "@/content/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow={new Date(post.date).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        title={post.title}
        description={post.excerpt}
      />
      <Section>
        <article className="mx-auto max-w-3xl">
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl shadow-xl">
            <Image src={post.image} alt="" fill preload sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
          <p className="text-base leading-relaxed text-muted">
            {post.excerpt}
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            New Vibrant PU College at Kallabettu, Moodubidire offers residential PUC with integrated
            Vistaara (NEET), Akanksha (JEE/CET) and Medical Excel pathways — backed by VAIL’s
            experienced faculty team, weekly testing, guided study hours, and campus hostel care.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            For admissions counselling, visit campus or reach our team on WhatsApp and phone. We
            help parents and students choose the right integrated program for board and competitive
            goals.
          </p>
          <Link href="/admissions" className="mt-8 inline-flex font-semibold text-brand hover:underline">
            Start your admission enquiry →
          </Link>
        </article>
      </Section>
      <FinalCta />
    </>
  );
}
