import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { galleryAlbums } from "@/content/results";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Campus life, Vibrant Day, sports and celebrations at New Vibrant PU College.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at Vibrant"
        description="Moments from campus, celebrations, and student activities at Moodbidri."
      />
      {galleryAlbums.map((album, index) => (
        <Section
          key={album.title}
          title={album.title}
          tone={index % 2 === 1 ? "surface" : "default"}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {album.images.map((image) => (
              <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
