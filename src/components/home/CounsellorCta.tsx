import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { brochureWhatsappUrl, whatsappUrl } from "@/lib/whatsapp";
import { site } from "@/content/site";

export function CounsellorCta() {
  return (
    <section className="border-y border-line bg-white py-12 md:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8 lg:gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">
            Admissions desk
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-ink md:text-4xl">
            Need help choosing Vistaara, Akanksha or Medical Excel?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
            Speak with our admissions team or request the brochure on WhatsApp —{" "}
            {site.phones[0].number}.
          </p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={whatsappUrl()}
              className="w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Talk to Admissions
            </Button>
            <Button
              href={brochureWhatsappUrl()}
              variant="secondary"
              className="w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Brochure
            </Button>
          </div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden md:aspect-[4/3]">
          <Image
            src="/images/campus/campus-2.jpg"
            alt="Admissions counselling at New Vibrant PU College"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </section>
  );
}
