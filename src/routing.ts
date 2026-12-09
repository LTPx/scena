import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es", "de"],
  defaultLocale: "en",
  localeDetection: false,
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
});
