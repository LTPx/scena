import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n.ts");

const legalRedirects = [
  ["/es/aviso-legal", "/es/legal-notice"],
  ["/legal-advice", "/en/legal-notice"],
  ["/de/rechtlicher-hinweis", "/de/legal-notice"],
  ["/es/politica-de-privacidad", "/es/privacy-policy"],
  ["/privacy-policy-en", "/en/privacy-policy"],
  ["/de/datenschutzbestimmungen", "/de/privacy-policy"],
  ["/es/politica-de-cookies", "/es/cookie-policy"],
  ["/cookies-policy", "/en/cookie-policy"],
  ["/de/cookies-politik", "/de/cookie-policy"],
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "staging.e-scena.com",
      },
    ],
  },
  async redirects() {
    return legalRedirects.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
};

export default withNextIntl(nextConfig);
