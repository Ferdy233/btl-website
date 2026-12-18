"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

export type Field =
  | { name: string; label: string; type: "text" | "email" | "tel" | "number"; required?: boolean; half?: boolean; placeholder?: string; autoComplete?: string }
  | { name: string; label: string; type: "select"; options: { value: string; label: string }[]; required?: boolean; half?: boolean }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string };

type Props = {
  fields: Field[];
  subject: string;
  submitLabel: string;
  /** Query-string key whose value pre-selects a matching select field (e.g. ?programme=robotics-automation). */
  prefillParam?: { param: string; field: string };
};

const inputClass =
  "w-full rounded-[14px] border border-navy-950/20 bg-white px-4 py-3.5 text-[16px] text-navy-950 placeholder:text-navy-950/45 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none";

/**
 * Accessible enquiry form. With no backend configured yet it opens the visitor's
 * email app with the details filled in.
 * TODO: post to a form service or API route (e.g. Resend, Formspree) before launch.
 */
export function EnquiryForm({ fields, subject, submitLabel, prefillParam }: Props) {
  const params = useSearchParams();
  const prefill = prefillParam ? params.get(prefillParam.param) : null;
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields.map((f) => {
      const raw = String(data.get(f.name) ?? "").trim();
      const value = f.type === "select" ? (f.options.find((o) => o.value === raw)?.label ?? raw) : raw;
      return `${f.label}: ${value || "—"}`;
    });
    const href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-card bg-tint-blue p-8 text-brand-ink">
        <h3 className="text-h3">Almost done!</h3>
        <p className="mt-3 text-[16px] leading-[26px]">
          Your email app should have opened with your details filled in — just press send. If it didn&apos;t, email
          us at{" "}
          <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>{" "}
          or call{" "}
          <a className="font-semibold underline" href={site.contact.phoneHref}>
            {site.contact.phone}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-5 cursor-pointer font-semibold underline">
          Edit my details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const span = f.type === "textarea" || !("half" in f && f.half) ? "sm:col-span-2" : "";
        const id = `field-${f.name}`;
        return (
          <div key={f.name} className={`flex flex-col gap-2 ${span}`}>
            <label htmlFor={id} className="text-[15px] font-semibold text-navy-950">
              {f.label}
              {f.required && <span className="text-gold"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={5} placeholder={f.placeholder} className={inputClass} />
            ) : f.type === "select" ? (
              <select
                id={id}
                name={f.name}
                required={f.required}
                defaultValue={prefillParam?.field === f.name && prefill ? prefill : ""}
                className={inputClass}
              >
                <option value="" disabled>
                  Select an option
                </option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type}
                required={f.required}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                className={inputClass}
              />
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="mt-2 inline-flex h-[60px] w-full cursor-pointer items-center justify-center rounded-btn bg-navy-950 px-8 text-[16px] font-semibold text-white transition-colors hover:bg-navy-800 sm:h-[70px] sm:w-[250px]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
