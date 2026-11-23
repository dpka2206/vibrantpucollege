import { site } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";

const marqueeItems = [
  ...site.trustItems,
  ...site.sisterInstitutes.map((item) => item.name),
];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-white py-4">
      <Marquee duration={32} gap="3rem" className="py-1">
        {marqueeItems.map((item) => (
          <p
            key={item}
            className="flex shrink-0 items-center gap-3 text-xs font-semibold tracking-[0.16em] text-muted uppercase md:text-[11px]"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand/50" aria-hidden />
            {item}
          </p>
        ))}
      </Marquee>
    </section>
  );
}
