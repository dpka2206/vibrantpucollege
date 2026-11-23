import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-soft py-12 text-ink md:py-16">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block">
        <Image
          src="/images/campus/hero-1.jpg"
          alt=""
          fill
          className="object-cover opacity-90"
          sizes="42vw"
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #e8f5ef 0%, rgba(232,245,239,0.75) 45%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-brand uppercase">
            Next step
          </p>
          <h2 className="font-display mt-3 text-3xl leading-tight font-semibold md:text-4xl">
            Start your admissions conversation
          </h2>
          <p className="mt-4 text-base text-muted md:text-lg">
            Speak with our team about Vistaara, Akanksha, or Medical Excel — and visit campus
            when you are ready.
          </p>
          <p className="mt-3 text-sm text-muted">“{site.quote}”</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Button href="/admissions" variant="primary" className="w-full sm:w-auto">
            Apply Now
          </Button>
          <Button href={site.phones[0].href} variant="secondary" className="w-full sm:w-auto">
            Call Admissions
          </Button>
          <Button
            href={whatsappUrl()}
            variant="secondary"
            className="w-full sm:w-auto"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
