import { site } from "@/content/site";

export function whatsappUrl(message?: string) {
  const text =
    message ??
    `Hello, I would like to enquire about admissions at ${site.name}.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function brochureWhatsappUrl() {
  return whatsappUrl(
    `Hello, please share the admission brochure for ${site.name} (Vistaara / Akanksha / Medical Excel).`,
  );
}
