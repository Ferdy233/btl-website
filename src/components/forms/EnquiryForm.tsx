"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formsApi, site } from "@/content/site";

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
 * Accessible enquiry form. Posts to the registration server (saved in the admin and emailed to the office).
 * If the server can't be reached, offers to send the same details from the visitor's email app instead.
 */
export function EnquiryForm({ fields, subject, submitLabel, prefillParam }: Props) {
  const params = useSearchParams();
  const prefill = prefillParam ? params.get(prefillParam.param) : null;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries([...data.entries()].map(([k, v]) => [k, String(v).trim()]));
    const lines = fields.map((f) => {
      const raw = values[f.name] ?? "";
      const value = f.type === "select" ? (f.options.find((o) => o.value === raw)?.label ?? raw) : raw;
      return `${f.label}: ${value || "—"}`;
    });
    setMailto(`mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`);
    setState("sending");
    setError("");
    try {
      const res = await fetch(`${formsApi}/api/public/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        setState("sent");
        return;
      }
      if (res.status < 500 && body.error) {
        // Something to fix in the form (or too many tries), so no email fallback
        setMailto("");
        setError(body.error);
      } else {
        setError("We couldn't send your message just now.");
      }
    } catch {
      setError("We couldn't send your message just now.");
    }
    setState("error");
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-card bg-tint-blue p-8 text-brand-ink">
        <h3 className="text-h3">Message sent. Thank you!</h3>
        <p className="mt-3 text-[16px] leading-[26px]">
          Our team will get back to you shortly. If it&apos;s urgent, call or WhatsApp us on{" "}
          <a className="font-semibold underline" href={site.contact.phoneHref}>
            {site.contact.phone}
          </a>
          .
        </p>
        <button type="button" onClick={() => setState("idle")} className="mt-5 cursor-pointer font-semibold underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {/* Left empty by people; bots that fill it are ignored */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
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
      {state === "error" && (
        <div role="alert" className="rounded-[14px] bg-red-50 p-4 text-[15px] text-red-800 sm:col-span-2">
          {error}{" "}
          {mailto && (
            <>
              You can{" "}
              <a className="font-semibold underline" href={mailto}>
                send it from your email app
              </a>{" "}
              instead, or call{" "}
              <a className="font-semibold underline" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
              .
            </>
          )}
        </div>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="mt-2 disabled:cursor-wait disabled:opacity-70 inline-flex h-[60px] w-full cursor-pointer items-center justify-center rounded-btn bg-navy-950 px-8 text-[16px] font-semibold text-white transition-colors hover:bg-navy-800 sm:h-[70px] sm:w-[250px]"
        >
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
