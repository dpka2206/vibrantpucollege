import Image from "next/image";
import Link from "next/link";
import { leadership } from "@/content/leadership";
import { Section } from "@/components/ui/Section";

export function Leadership() {
  const people = [leadership.principal, leadership.ceo];

  return (
    <Section
      id="leadership"
      tone="paper"
      eyebrow="Leadership"
      title="From the Principal and CEO"
      description="Guidance from leaders who have shaped medical and engineering admissions across Karnataka."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {people.map((person) => (
          <article
            key={person.name}
            className="flex gap-5 border border-line bg-surface p-5 md:p-6"
          >
            <div className="relative h-[140px] w-[112px] shrink-0 overflow-hidden bg-brand-soft md:h-[160px] md:w-[128px]">
              <Image
                src={person.image}
                alt={person.name}
                fill
                className="object-cover object-top"
                sizes="128px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-semibold text-ink">{person.name}</h3>
              <p className="mt-1 text-sm text-brand">{person.title}</p>
              {"credentials" in person && person.credentials && (
                <p className="mt-1 text-xs text-muted">{person.credentials}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-ink">“{person.quote}”</p>
              {"epigraph" in person && person.epigraph && (
                <p className="mt-3 text-xs leading-relaxed text-muted italic">{person.epigraph}</p>
              )}
              <Link
                href="/about"
                className="mt-4 inline-flex text-sm font-semibold text-brand transition hover:text-brand-deep"
              >
                Read full message →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
