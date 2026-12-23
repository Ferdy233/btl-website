"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { formsApi } from "@/content/site";

/**
 * Newsletter sign-up from the footer design. Emails are saved on the registration server and listed
 * in the admin (Website tab), where they can be downloaded for a mailing tool.
 */
export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch(`${formsApi}/api/public/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: String(data.get("email") ?? "").trim(), website: data.get("website") ?? "" }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        setState("done");
        return;
      }
      setError(res.status < 500 && body.error ? body.error : "Sorry, that didn't work. Please try again later.");
    } catch {
      setError("Sorry, that didn't work. Please try again later.");
    }
    setState("error");
  }

  if (state === "done") {
    return (
      <p role="status" className="text-[16px] font-medium text-sky">
        Thanks for subscribing — we&apos;ll be in touch soon.
      </p>
    );
  }

  return (
    <form className="flex flex-col gap-[15px]" onSubmit={onSubmit}>
      <div className="flex flex-col gap-[15px] sm:flex-row">
        {/* Left empty by people; bots that fill it are ignored */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="flex h-[60px] w-full items-center gap-[5px] rounded-btn border border-white/60 px-[30px] focus-within:border-gold sm:w-[250px]">
          <Mail aria-hidden className="size-5 shrink-0" />
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
            className="w-full bg-transparent text-[16px] leading-6 placeholder:text-white/80 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={state === "sending"}
          className="h-[60px] w-full cursor-pointer rounded-btn bg-white text-[16px] font-semibold text-navy-950 transition-colors hover:bg-gold hover:text-white disabled:cursor-wait disabled:opacity-70 sm:w-[250px]"
        >
          {state === "sending" ? "SUBSCRIBING…" : "SUBSCRIBE"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="text-[15px] text-gold">
          {error}
        </p>
      )}
    </form>
  );
}
