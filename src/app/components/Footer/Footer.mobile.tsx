"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { ContactOfficeWp } from "../../_interfaces/wordpress-components";
import GlassButton from "../GlassButton";
import { Link } from "@/navigation";
import { SOCIAL_LINKS } from "./socialLinks";
import NewsletterForm from "./NewsletterForm";
import { openCookieSettings } from "../CookieBanner/consent";
import ObfuscatedEmail from "../ObfuscatedEmail";
import ObfuscatedLink from "../ObfuscatedLink";

interface Props {
  offices: ContactOfficeWp[];
  cta_url: string;
}

export default function FooterMobile({ offices, cta_url }: Props) {
  const t = useTranslations("Footer");
  const locale = useLocale();

  return (
    <footer className="relative isolate flex min-h-[850px] flex-col overflow-hidden px-[15px] pb-[20px] pt-[30px] font-sans text-white">
      <Image
        src="/footer-background.png"
        alt=""
        fill
        sizes="1530px"
        className="-z-10 object-cover"
      />

      <h2 className="color-text-footer heading-section-title">
        {t("ctaTitle")}
      </h2>
      <ObfuscatedLink
        href={cta_url?.trim() || `/${locale}/contact`}
        className="btn-gellix mt-6 w-fit"
      >
        {t("ctaButton")}
      </ObfuscatedLink>

      <NewsletterForm
        className="mt-[50px]"
        labelStyle={{ fontSize: 20, lineHeight: 1, marginBottom: 12 }}
      />

      <div
        className="
          -mx-5 mt-[50px] flex snap-x snap-mandatory gap-8 overflow-x-auto px-5
          scroll-pl-5 [-ms-overflow-style:none] [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {offices.map((office) => (
          <div key={office.label} className="w-[70%] flex-shrink-0 snap-start">
            {office.maps_url ? (
              <a
                href={office.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${office.label} - Google Maps`}
                className="inline-block"
              >
                <GlassButton as="span" variant="light">
                  {office.label}
                </GlassButton>
              </a>
            ) : (
              <GlassButton as="span" variant="light">
                {office.label}
              </GlassButton>
            )}
            <p className="paragraph-footer-mobile mt-[15px]">
              {office.address.split(" · ").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">{office.phone}</span>
              <ObfuscatedEmail encoded={office.email} className="underline" />
            </p>
          </div>
        ))}
        <div aria-hidden className="w-1 flex-shrink-0" />
      </div>

      <div className="mt-[50px] grid grid-cols-[1fr_35%] gap-4">
        <div className="paragraph-final-footer-mobile">
          <p>{t("followUs")}</p>
          <p className="text-[20px] leading-[27px]">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>{" "}
            |{" "}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>

        <div className="paragraph-final-footer footer-links">
          <p>
            <Link href="/legal-notice">{t("legalNotice")}</Link>
          </p>
          <p>
            <Link href="/privacy-policy">{t("privacyPolicy")}</Link>
          </p>
          <p>
            <Link href="/cookie-policy">{t("cookies")}</Link>
          </p>
          <p>
            <button
              type="button"
              className="cursor-pointer text-left"
              onClick={openCookieSettings}
            >
              {t("cookieSettings")}
            </button>
          </p>
          <p className="mt-4">
            <a
              href="https://bypositive.es/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("designBy")} Positive
            </a>
          </p>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-[1fr_35%] items-end gap-4 pt-16">
        <Image
          src="/logo-footer.svg"
          alt="Scena"
          width={220}
          height={122}
          className="h-[40px] w-auto"
        />
        <span className="color-text-footer font-quadrant text-[21.58px] font-normal not-italic leading-[100%] tracking-[0%]">
          living
          <br />
          technology
        </span>
      </div>
    </footer>
  );
}
