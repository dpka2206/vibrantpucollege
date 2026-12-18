import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { newsPosts } from "@/content/news";
import { footerLinks, navLinks } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...navLinks.map((l) => l.href),
    ...footerLinks.map((l) => l.href),
    "/admissions",
    ...courses.map((c) => `/courses/${c.slug}`),
    ...newsPosts.map((p) => `/news/${p.slug}`),
  ]);
  return [...paths].map((path) => ({ url: `https://vibrantpucollege.com${path}` }));
}
