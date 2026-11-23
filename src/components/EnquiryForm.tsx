"use client";

import { FormEvent, useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/whatsapp";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("Vistaara");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const body = [
      `Admission enquiry for ${site.name}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Course interest: ${course}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappUrl(body), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-line bg-surface p-6">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
          Student / Parent name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
          Phone number
        </label>
        <input
          id="phone"
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>
      <div>
        <label htmlFor="course" className="mb-1.5 block text-sm font-medium">
          Course interest
        </label>
        <select
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-brand"
        >
          <option>Vistaara</option>
          <option>Akanksha</option>
          <option>Medical Excel</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-md border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>
      <Button type="submit" className="w-full">
        Send via WhatsApp
      </Button>
      <p className="text-center text-xs text-muted">
        Or email{" "}
        <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
          {site.email}
        </a>
      </p>
    </form>
  );
}
