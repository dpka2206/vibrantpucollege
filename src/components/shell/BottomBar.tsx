import Link from "next/link";
import { Icon } from "@/components/Icons";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function BottomBar() {
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1fr_1.4fr] gap-2 border-t border-line bg-white p-2 lg:hidden">
      <a href={site.phones[0].href} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-navy/30 text-sm font-bold text-navy"><Icon name="phone" />Call</a>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0f7a3d] text-sm font-bold text-white"><Icon name="quote" />WhatsApp</a>
      <Link href="/admissions" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sun text-sm font-extrabold text-navy-deep"><Icon name="apply" />Apply Now</Link>
    </nav>
  );
}
