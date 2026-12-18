"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

/**
 * Newsletter sign-up from the footer design.
 * TODO: connect to the mailing-list provider (e.g. Mailchimp/Brevo) — it currently only confirms locally.
 */
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className="text-[16px] font-medium text-sky">
        Thanks for subscribing — we&apos;ll be in touch soon.
      </p>
    );
  }

  return (
    <form
      className="flex flex-col gap-[15px] sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label className="flex h-[60px] w-full items-center gap-[5px] rounded-btn border border-white/60 px-[30px] focus-within:border-gold sm:w-[250px]">
        <Mail aria-hidden className="size-5 shrink-0" />
        <span className="sr-only">Email address</span>
        <input
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="w-full bg-transparent text-[16px] leading-6 placeholder:text-white/80 focus:outline-none"
        />
      </label>
      <button
        type="submit"
        className="h-[60px] w-full cursor-pointer rounded-btn bg-white text-[16px] font-semibold text-navy-950 transition-colors hover:bg-gold hover:text-white sm:w-[250px]"
      >
        SUBSCRIBE
      </button>
    </form>
  );
}
