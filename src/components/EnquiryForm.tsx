"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

const field = "min-h-12 w-full rounded-xl border border-line bg-paper px-4 text-base transition-colors focus:border-navy focus:bg-white";

export function EnquiryForm({ purpose = "Admission enquiry" }: { purpose?: string }) {
  const [sentUrl, setSentUrl] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `${purpose} for ${site.name}`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Course interest: ${data.get("course")}`,
      data.get("message") ? `Message: ${data.get("message")}` : "",
    ].filter(Boolean).join("\n");
    const url = whatsappUrl(body);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-5 text-ink shadow-[0_24px_60px_-30px_rgba(8,42,99,0.55)] ring-1 ring-navy/10 md:p-8">
      <h2 className="font-display text-2xl font-extrabold text-navy-deep">{purpose}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold">
          Student / Parent name
          <input name="name" required autoComplete="name" className={`${field} mt-1.5 font-normal`} />
        </label>
        <label className="block text-sm font-bold">
          Phone number
          <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,15}" title="Enter a 10-digit phone number" className={`${field} mt-1.5 font-normal`} />
        </label>
      </div>
      <label className="block text-sm font-bold">
        Course interest
        <select name="course" className={`${field} mt-1.5 font-normal`}>
          <option>Vistaara (PCMB · NEET)</option>
          <option>Akanksha (PCMC · JEE)</option>
          <option>Medical Excel</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm font-bold">
        Message <span className="font-normal text-muted">(optional)</span>
        <textarea name="message" rows={3} className={`${field} mt-1.5 py-3 font-normal`} />
      </label>
      <Button type="submit" variant="sun" className="w-full rounded-full text-base">Send on WhatsApp</Button>
      <p role="status" className="text-center text-sm text-muted">
        {sentUrl ? (
          <>Press send in WhatsApp to finish. Didn’t open? <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-navy underline">Open WhatsApp</a></>
        ) : (
          <>This opens WhatsApp with your details filled in. Or email <a href={`mailto:${site.email}`} className="font-bold text-navy underline">{site.email}</a></>
        )}
      </p>
    </form>
  );
}
