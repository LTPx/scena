import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Script from "next/script";
import { routing } from "@/routing";
import { SITE_URL } from "@/app/_services/seo";
import { getContactPage } from "@/app/_services/api";
import "./globals.css";
import App from "./app";
import CookieBanner from "../components/CookieBanner";
import {
  GTM_ID,
  consentDefaultScript,
  gtmScript,
} from "../components/CookieBanner/gtm";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  const contactData = await getContactPage(locale as "en" | "es" | "de").catch(
    () => ({
      offices: [],
      cta_url: "",
      background_image: null,
    }),
  );

  return (
    <html lang={locale}>
      <head>
        <Script
          id="consent-default"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: consentDefaultScript }}
        />
        <Script
          id="gtm"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: gtmScript }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <NextIntlClientProvider locale={locale} messages={messages}>
          <App offices={contactData.offices} cta_url={contactData.cta_url}>
            {children}
          </App>{" "}
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
