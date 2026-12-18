import { Icon, type IconName } from "@/components/Icons";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const cards: { title: string; icon: IconName; links: { text: string; href: string }[] }[] = [
  { title: "Call admissions", icon: "phone", links: site.phones.map((p) => ({ text: p.number, href: p.href })) },
  { title: "WhatsApp us", icon: "quote", links: [{ text: "Start a chat", href: whatsappUrl() }] },
  { title: "Email", icon: "mail", links: [{ text: site.email, href: `mailto:${site.email}` }] },
  { title: "Visit campus", icon: "pin", links: [{ text: site.address.full, href: "https://www.google.com/maps/search/?api=1&query=New+Vibrant+PU+College+Kallabettu+Moodubidire" }] },
];

export function ContactCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {cards.map((card) => (
        <li key={card.title} className="rounded-2xl bg-white p-5 card">
          <span className="icon-chip"><Icon name={card.icon} className="h-6 w-6" /></span>
          <h2 className="t-card mt-3  text-navy-deep">{card.title}</h2>
          <ul>
            {card.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-block break-words py-1 text-sm font-semibold text-muted underline-offset-4 [overflow-wrap:anywhere] hover:text-navy hover:underline">{link.text}</a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
