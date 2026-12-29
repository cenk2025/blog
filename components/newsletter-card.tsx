"use client";

import type { Dictionary, Locale } from "@/lib/i18n";
import { company } from "@/lib/site";
import Image from "next/image";
import { useState, type FormEvent } from "react";

// Black CTA band with a gradient pill, as in the VOON IQ email/web templates.
// Signs people up to the voon.fi newsletter: /api/newsletter is rewritten to voon.fi (see next.config.ts),
// which emails a confirmation link. Nobody is on the list before they click it.
export function NewsletterCard({ locale, text }: { locale: Locale; text: Dictionary["newsletter"] }) {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          website: data.get("website"),
          consent: data.get("consent") === "on",
          locale
        })
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
    } catch (error) {
      console.error("Newsletter signup failed:", error);
      setStatus("error");
    }
  };

  return (
    <div id="newsletter" className="relative scroll-mt-24 overflow-hidden rounded-[34px] bg-black px-7 py-14 text-[#f5f5f7] md:px-16 md:py-20">
      <Image
        src="/brand/voon-mark-color.png"
        alt=""
        width={1564}
        height={1420}
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-10 h-auto w-72 opacity-[0.14] md:w-[26rem]"
      />
      <div className="relative max-w-2xl">
        <h2 className="t-title text-[#f5f5f7]">{text.title}</h2>
        <p className="mt-4 text-[19px] leading-[1.45] text-[#a1a1a6]">{text.subtitle}</p>

        <div role="status">
          {status === "sent" && (
            <p className="mt-8 rounded-[22px] bg-[#1d1d1f] p-6 text-[19px] leading-[1.45]">{text.sent}</p>
          )}
        </div>

        {status !== "sent" && (
          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                aria-label={text.placeholder}
                type="email"
                name="email"
                required
                maxLength={160}
                autoComplete="email"
                placeholder={text.placeholder}
                className="h-[52px] w-full shrink-0 rounded-full bg-[#1d1d1f] px-6 text-[17px] text-[#f5f5f7] outline-none ring-1 ring-[#424245] transition placeholder:text-[#a1a1a6] focus:ring-[#ff5a7f] sm:w-auto sm:flex-1 sm:shrink"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn btn-primary h-[52px] px-7 disabled:opacity-60"
              >
                {status === "loading" ? text.sending : text.button}
              </button>
            </div>

            <div className="mt-4 text-[15px] leading-normal text-[#a1a1a6]">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-3">
                <input type="checkbox" name="consent" required className="h-5 w-5 shrink-0 accent-[#d81b47]" />
                <span>{text.consent}</span>
              </label>
              <a
                href={`${company.url}/tietosuoja`}
                target="_blank"
                rel="noreferrer"
                className="ml-8 inline-flex min-h-[44px] items-center underline underline-offset-2 hover:text-[#f5f5f7]"
              >
                {text.privacy}
              </a>
            </div>

            {/* Honeypot: people never see it, bots fill it in. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />

            {status === "error" && (
              <p role="alert" className="mt-3 text-[17px] text-[#ff5a7f]">
                {text.error}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
