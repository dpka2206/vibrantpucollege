export type Course = {
  slug: "vistaara" | "akanksha" | "medical-excel";
  name: string;
  shortName: string;
  tagline: string;
  duration: string;
  focus: string;
  summary: string;
  details: string[];
  image: string;
};

export const courses: Course[] = [
  {
    slug: "vistaara",
    name: "Vistaara",
    shortName: "Vistaara",
    tagline: "2-year NEET classroom integrated program",
    duration: "2 Years",
    focus: "PCMB · NEET · CET",
    summary:
      "For PCMB students, NEET and CET integrated coaching begins from day one — designed to secure a government medical seat in the first attempt.",
    details: [
      "Integrated NEET and CET coaching from day one for PCMB students",
      "Built for rising cut-offs and growing NEET aspirant competition in Karnataka",
      "Guidance for B.Sc. Agriculture and Veterinary science with tailored coaching",
      "Weekly competitive tests and guided study hours with subject faculty",
      "Score Improvement Programme (SIP) for students who need extra support",
    ],
    image: "/images/campus/campus-2.jpg",
  },
  {
    slug: "akanksha",
    name: "Akanksha",
    shortName: "Akanksha",
    tagline: "2-year JEE (IIT) / CET classroom integrated program",
    duration: "2 Years",
    focus: "PCMC · JEE · CET",
    summary:
      "A rigorous two-year classroom program that blends PUC academics with JEE Advanced and CET preparation for aspiring engineers.",
    details: [
      "Integrated JEE (IIT) and CET classroom coaching alongside PUC",
      "Concept-first teaching with rigorous problem-solving practice",
      "Regular testing aligned to board and competitive exam patterns",
      "Doubt-clearing sessions with experienced subject faculty",
      "Mentorship from faculty with proven JEE and CET results",
    ],
    image: "/images/campus/hero-1.jpg",
  },
  {
    slug: "medical-excel",
    name: "Medical Excel",
    shortName: "Medical Excel",
    tagline: "Focused NEET pathway for score improvement",
    duration: "Focused track",
    focus: "NEET excellence",
    summary:
      "An intensive medical pathway designed to close learning gaps and push serious NEET aspirants toward their target scores.",
    details: [
      "Focused NEET preparation with strong fundamentals",
      "Personalised attention for score improvement",
      "Practice-heavy modules with regular assessment",
      "Motivation-oriented counselling sessions",
      "Ideal for students aiming to bridge board and competitive readiness",
    ],
    image: "/images/campus/campus-3.jpg",
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
