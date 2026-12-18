import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { navLinks } from "@/content/site";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="We couldn’t find that page" description="The link may be old. Choose where to go next." />
      <Section>
        <ul className="flex flex-wrap gap-3">
          {navLinks.map((link) => (
            <li key={link.href}><Button href={link.href} variant="secondary" >{link.label}</Button></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
