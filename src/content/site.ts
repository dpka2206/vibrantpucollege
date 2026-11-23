export const site = {
  name: "New Vibrant PU College",
  shortName: "Vibrant PU",
  tagline: "Where NEET, JEE & CET success stories begin",
  description:
    "Top residential PU college in Karnataka offering integrated NEET, JEE and CET coaching at Kallabettu, Moodbidri.",
  address: {
    line1: "Kallabettu, Moodbidri",
    line2: "Mangalore District – 574197",
    full: "New Vibrant PU College (A unit of Vibrant Education and Charitable Trust), Kallabettu, Moodbidri, Mangalore District – 574197",
  },
  phones: [
    { label: "Admissions", number: "9108302269", href: "tel:+919108302269" },
    { label: "Admissions", number: "7411649881", href: "tel:+917411649881" },
  ],
  whatsapp: "917411649881",
  email: "info@vibrantpucollege.com",
  quote:
    "Education is not just a preparation for examination; education is preparation for life itself!",
  sisterInstitutes: [
    { name: "Sri Mahaveera PU College" },
    { name: "Sri Aurobindo PU College" },
    { name: "Vibrant CNM PU College" },
  ],
  trustItems: [
    "Residential PU campus",
    "Integrated NEET · JEE · CET",
    "Moodbidri, Karnataka",
    "VAIL faculty network",
  ],
} as const;

export const navLinks = [
  { label: "Highlights", href: "/#highlights", sectionId: "highlights" },
  { label: "Outcomes", href: "/#outcomes", sectionId: "outcomes" },
  { label: "Programs", href: "/#programs", sectionId: "programs" },
  { label: "Why Vibrant", href: "/#why-vibrant", sectionId: "why-vibrant" },
  { label: "Campus", href: "/#campus-life", sectionId: "campus-life" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
  { label: "Admissions", href: "/admissions", sectionId: null },
  { label: "Contact", href: "/contact", sectionId: null },
] as const;

export const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Faculty", href: "/faculty" },
  { label: "Admissions", href: "/admissions" },
  { label: "Vistaara", href: "/courses/vistaara" },
  { label: "Akanksha", href: "/courses/akanksha" },
  { label: "Medical Excel", href: "/courses/medical-excel" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Results", href: "/results" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;
