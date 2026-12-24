import type { Detail } from "@/data/scholarship";

export function FactList({ items }: { items: Detail[] }) {
  return (
    <dl className="facts">
      {items.map((d) => (
        <div key={d.label}>
          <dt>{d.label}</dt>
          <dd className={d.tbc ? "tbc" : undefined}>{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailList({ className, items }: { className: string; items: Detail[] }) {
  return (
    <ul className={className}>
      {items.map((d) => (
        <li key={d.label}>
          <b>{d.label}</b>
          <span className={d.tbc ? "tbc" : undefined}>{d.value}</span>
        </li>
      ))}
    </ul>
  );
}
