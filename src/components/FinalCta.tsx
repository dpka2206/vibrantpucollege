import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-gradient-to-br from-sun to-sun-deep gutter py-12">
      <div className="rise wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="t-section text-navy-deep">Your rank story starts here.</h2>
          <p className="mt-2 font-semibold text-navy-deep/80">Speak with our team about courses, hostel and scholarships.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href="/admissions">Apply Now</Button>
          <Button href={site.phones[0].href} variant="onDark">Call</Button>
          <Button href={whatsappUrl()} variant="onDark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}
