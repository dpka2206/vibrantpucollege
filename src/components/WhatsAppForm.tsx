"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { WHATSAPP_URL } from "@/data/site";
import { CheckIcon } from "./icons";

type Rule = "name" | "phone" | "select";

export type Field = {
  name: string;
  /** Label shown above the field. */
  label: string;
  /** Short label used in the WhatsApp message. */
  short: string;
  type?: "text" | "phone" | "select" | "textarea";
  rule?: Rule;
  options?: string[];
  /** First, empty choice of a select. Without it the first option is preselected. */
  emptyOption?: string;
  placeholder?: string;
  autoComplete?: string;
  optional?: boolean;
  full?: boolean;
};

type Props = {
  title: string;
  intro: string;
  /** First line of the WhatsApp message. */
  subject: string;
  doneTitle: string;
  footnote: string;
  buttonClassName: string;
  fields: Field[];
};

const RULES: Record<Rule, (value: string) => string> = {
  name: (v) => (v.trim().length >= 2 ? "" : "Enter the full name."),
  phone: (v) => (/^[6-9]\d{9}$/.test(v) ? "" : "Enter a 10-digit Indian mobile number."),
  select: (v) => (v ? "" : "Choose one option."),
};

const errorFor = (field: Field, value: string) => (field.rule ? RULES[field.rule](value) : "");
const initialValue = (f: Field) => (f.type === "select" && f.emptyOption === undefined ? (f.options?.[0] ?? "") : "");

/** Checks the details, shows a summary, then hands over to WhatsApp to send them. */
export function WhatsAppForm({ title, intro, subject, doneTitle, footnote, buttonClassName, fields }: Props) {
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.name, initialValue(f)])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const change = (field: Field, raw: string) => {
    const value = field.type === "phone" ? raw.replace(/\D/g, "").slice(0, 10) : raw;
    setValues((v) => ({ ...v, [field.name]: value }));
    if (errors[field.name] || field.type === "select") setErrors((e) => ({ ...e, [field.name]: errorFor(field, value) }));
  };

  const blur = (field: Field) => {
    const value = values[field.name];
    if (value) setErrors((e) => ({ ...e, [field.name]: errorFor(field, value) }));
  };

  const focusField = (name: string) => formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = Object.fromEntries(fields.map((f) => [f.name, errorFor(f, values[f.name])]));
    setErrors(found);
    const firstBad = fields.find((f) => found[f.name]);
    if (firstBad) focusField(firstBad.name);
    else setDone(true);
  };

  const rows = fields.map((f) => {
    const value = values[f.name].trim();
    return { label: f.short, value: value && f.type === "phone" ? `+91 ${value}` : value };
  });

  const control = (field: Field): ReactNode => {
    const error = errors[field.name];
    const shared = {
      id: `f-${field.name}`,
      name: field.name,
      value: values[field.name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": `f-${field.name}-error`,
      onBlur: () => blur(field),
      onChange: (e: { target: { value: string } }) => change(field, e.target.value),
    };
    switch (field.type) {
      case "select":
        return (
          <select {...shared}>
            {field.emptyOption !== undefined && <option value="">{field.emptyOption}</option>}
            {field.options?.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        );
      case "textarea":
        return <textarea {...shared} placeholder={field.placeholder} />;
      case "phone":
        return (
          <div className="ph">
            <span>+91</span>
            <input {...shared} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={field.placeholder} />
          </div>
        );
      default:
        return <input {...shared} autoComplete={field.autoComplete} placeholder={field.placeholder} />;
    }
  };

  if (done) {
    const text = [subject, ...rows.map((r) => `${r.label}: ${r.value || "-"}`)].join("\n");
    return (
      <div className="done" role="status" tabIndex={-1} ref={doneRef}>
        <div className="tick">
          <CheckIcon />
        </div>
        <h3>{doneTitle}</h3>
        <p>Tap the button to send these details to our admissions team on WhatsApp.</p>
        <dl>
          {rows
            .filter((r) => r.value)
            .map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
        </dl>
        <div className="row">
          <a className="btn btn-sun" href={`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">
            Send on WhatsApp
          </a>
          <button className="btn btn-line" type="button" onClick={() => setDone(false)}>
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="fgrid" noValidate onSubmit={submit} ref={formRef}>
      <div className="full">
        <h3>{title}</h3>
        <p className="sub2">{intro}</p>
      </div>
      {fields.map((field) => (
        <div key={field.name} className={field.full ? "field full" : "field"}>
          <label htmlFor={`f-${field.name}`}>
            {field.label}
            {field.optional && <span className="opt"> (optional)</span>}
          </label>
          {control(field)}
          <small className="ferr" id={`f-${field.name}-error`}>
            {errors[field.name]}
          </small>
        </div>
      ))}
      <div className="fsubmit">
        <button className={`btn ${buttonClassName}`} type="submit">
          Continue
        </button>
        <small>{footnote}</small>
      </div>
    </form>
  );
}
