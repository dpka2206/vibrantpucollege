import Image from "next/image";
import { partners } from "@/content/partners";

export function PartnerGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {partners.map((partner) => (
        <li key={partner.name} className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="relative aspect-[4/3]">
            <Image src={partner.image} alt={partner.name} fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover" />
          </div>
          <div className="p-4 text-center">
            <p className="font-display text-lg font-bold text-navy">{partner.name}</p>
            <p className="text-sm text-muted">{partner.city}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
