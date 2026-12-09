"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/navigation";

const ENDPOINT =
  process.env.NEXT_PUBLIC_NEWSLETTER_URL ??
  "https://staging.e-scena.com/wp-json/scena/v1/newsletter";

type Status = "idle" | "sending" | "success" | "error" | "tooMany";

interface Props {
  labelStyle?: React.CSSProperties;
  className?: string;
}

export default function NewsletterForm({ labelStyle, className = "" }: Props) {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"), // trampa anti-spam
          lang: locale,
        }),
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus(res.status === 429 ? "tooMany" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={`max-w-md ${className}`} onSubmit={handleSubmit}>
      <p className="color-text-footer" style={labelStyle}>
        {t("newsletterLabel")}
      </p>

      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        aria-label={t("emailPlaceholder")}
        placeholder={t("emailPlaceholder")}
        className="w-full border-b border-white/60 bg-transparent pb-2 text-[12px] placeholder-white/70 outline-none focus:border-white"
      />

      {/* Honeypot: oculto para personas */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <label className="mt-3 flex cursor-pointer items-start gap-2 text-[12px]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-[2px] cursor-pointer accent-[#A89572]"
        />
        <span>{t("newsletterConsent")}</span>
      </label>

      <p className="mt-2 text-[11px] opacity-80">
        {t.rich("newsletterPrivacy", {
          link: (chunks) => (
            <Link href="/privacy-policy" className="underline">
              {chunks}
            </Link>
          ),
        })}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="cursor-pointer mt-4 btn-gellix disabled:opacity-50"
      >
        {status === "sending" ? t("newsletterSending") : t("send")}
      </button>

      <p role="status" className="mt-2 text-[12px]">
        {status === "success" && t("newsletterSuccess")}
        {status === "error" && t("newsletterError")}
        {status === "tooMany" && t("newsletterTooMany")}
      </p>
    </form>
  );
}
