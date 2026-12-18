import Image from "next/image";
import { Icon } from "@/components/Icons";
import type { Topper } from "@/content/results";

type PersonProps = { photo: string; name: string; line?: string; sub?: string; value?: string };

/** The single card used for directors, faculty, doctors and toppers. */
export function PersonCard({ photo, name, line, sub, value }: PersonProps) {
  return (
    <li className="card card-link group flex flex-col overflow-hidden text-center">
      <div className="relative aspect-[4/5] overflow-hidden bg-navy-soft">
        <Image src={photo} alt={name} fill sizes="(max-width: 640px) 45vw, 210px" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      </div>
      {value && <p className="bg-navy px-2 py-2 text-base font-extrabold tabular-nums leading-tight text-sun">{value}</p>}
      <div className="flex flex-1 flex-col gap-0.5 px-2 py-3">
        <p className="text-sm font-extrabold leading-snug text-navy-deep">{name}</p>
        {line && <p className="text-xs font-bold text-crimson">{line}</p>}
        {sub && <p className="text-xs text-muted">{sub}</p>}
      </div>
    </li>
  );
}

export function TopperGrid({ people }: { people: Topper[] }) {
  return (
    <ul className={people.length === 6 ? "people-six" : "people"}>
      {people.map((p) => (
        <PersonCard key={p.name + p.value} photo={p.photo} name={p.name} value={p.value} sub={p.label} />
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
          <Icon name="check" className="mt-1 h-4 w-4 text-leaf" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function FeatureCards({ groups }: { groups: readonly { title: string; items: readonly string[] }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <article key={group.title} className="card p-6">
          <h3 className="t-card mb-3 border-b-2 border-sun pb-3 text-navy-deep">{group.title}</h3>
          <CheckList items={group.items} />
        </article>
      ))}
    </div>
  );
}
