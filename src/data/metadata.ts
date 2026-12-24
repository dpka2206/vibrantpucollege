import type { Metadata } from "next";

/** Title, description and social sharing card for a page. */
export function pageMetadata(title: string, description: string): Metadata {
  return { title, description, openGraph: { type: "website", title, description, images: ["/img/og.jpg"] } };
}
