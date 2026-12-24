export const SITE_NAME = "New Vibrant PU College";
export const WHATSAPP = "917411417028";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;
export const MAP_QUERY = encodeURIComponent("New Vibrant PU College Kallabettu Moodbidri");
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export type NavItem = { label: string; href: string } | { label: string; items: { label: string; note: string; href: string }[] };

export const NAV: NavItem[] = [
  {
    label: "Achievements",
    items: [
      { label: "Results 2026", note: "II PUC, NEET, JEE, K-CET", href: "/achievements#results" },
      { label: "Toppers at IITs & NITs", note: "Where our 2026 batch went", href: "/achievements#stars" },
      { label: "Awards & recognition", note: "Times Business Awards and more", href: "/achievements#awards" },
    ],
  },
  {
    label: "Academics",
    items: [
      { label: "Courses & combinations", note: "Vistaara, Akanksha, Medical Excel", href: "/academics#courses" },
      { label: "Integrated curriculum", note: "NEET, JEE, K-CET, NATA", href: "/academics#curriculum" },
      { label: "Our faculty", note: "70+ teachers, 9 departments", href: "/academics#faculty" },
    ],
  },
  { label: "Scholarship exam", href: "/scholarship" },
  { label: "Campus life", href: "/campus-life" },
  { label: "Contact", href: "/contact" },
];
