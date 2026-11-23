export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
};

export const newsPosts: NewsPost[] = [
  {
    slug: "best-residential-pu-college-karnataka-2026",
    title: "Best Residential PU College in Karnataka: Complete 2026 Guide for Students & Parents",
    excerpt:
      "What to look for in a residential PU college — integrated coaching, hostel care, faculty depth, and results — and why Moodbidri stands out.",
    date: "2026-03-01",
    image: "/images/campus/campus-3.jpg",
  },
  {
    slug: "best-neet-coaching-karnataka-2026",
    title: "Best NEET Coaching in Karnataka: Complete 2026 Guide for Students",
    excerpt:
      "A practical guide to choosing NEET coaching with integrated PUC — testing systems, doubt support, and Score Improvement Programmes.",
    date: "2026-02-15",
    image: "/images/campus/studying.jpg",
  },
  {
    slug: "kcet-2026-answer-key-analysis",
    title: "KCET 2026 Answer Key & Complete Paper Analysis (All Subjects)",
    excerpt:
      "Live updates and subject-wise analysis for KCET aspirants preparing with Vibrant’s integrated CET pathway.",
    date: "2026-04-20",
    image: "/images/gallery/g6.jpg",
  },
];

export function getNewsPost(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
