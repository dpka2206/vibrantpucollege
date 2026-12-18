export const site = {
  name: "New Vibrant PU College",
  fullName: "New Vibrant Pre-University College",
  shortName: "Vibrant PU",
  trust: "A unit of Vibrant Educational and Charitable Trust®",
  tagline: "Together we will make a difference",
  collegeCode: "SS0363",
  description:
    "Residential PU college in Moodubidire with integrated NEET, JEE, K-CET and NATA coaching.",
  address: {
    line1: "Vidyapeetha Campus, Kallabettu",
    line2: "Moodubidire, Karnataka – 574197",
    full: "Vidyapeetha Campus, Kallabettu, Moodubidire, Dakshina Kannada, Karnataka – 574197",
  },
  phones: [
    { label: "Admissions", number: "74114 17028", href: "tel:+917411417028" },
    { label: "Admissions", number: "74116 49881", href: "tel:+917411649881" },
    { label: "Admissions", number: "91083 02269", href: "tel:+919108302269" },
  ],
  whatsapp: "917411649881",
  email: "info@vibrantpucollege.com",
} as const;

export const navLinks = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Faculty", href: "/faculty", icon: "faculty" },
  { label: "Campus & Facilities", href: "/campus", icon: "campus" },
  { label: "Integrated Coaching Curriculum", href: "/curriculum", icon: "book" },
  { label: "Competitive Exams", href: "/competitive-exams", icon: "exam" },
  { label: "Results", href: "/results", icon: "result" },
  { label: "Achievements", href: "/achievements", icon: "award" },
  { label: "Events", href: "/events", icon: "calendar" },
  { label: "Testimonials", href: "/testimonials", icon: "quote" },
  { label: "Academic Partners", href: "/partners", icon: "partners" },
  { label: "Contact Us", href: "/contact", icon: "phone" },
] as const;

export const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Scholarship Exam", href: "/scholarship" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;
