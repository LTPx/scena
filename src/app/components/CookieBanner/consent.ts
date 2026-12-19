export const CONSENT_KEY = "scena-cookie-consent";

export const CONSENT_CHANGE_EVENT = "cookie-consent-change";

export const CONSENT_OPEN_EVENT = "cookie-settings-open";

export const CONSENT_MAX_AGE_MS = 395 * 24 * 60 * 60 * 1000;

export interface CookiePrefs {
  analytics: boolean;
  marketing: boolean;
}

export interface CookieConsent extends CookiePrefs {
  technical: true;
  updatedAt: number;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function updateGtagConsent(prefs: CookiePrefs) {
  if (typeof window === "undefined") return;

  const analytics = prefs.analytics ? "granted" : "denied";
  const marketing = prefs.marketing ? "granted" : "denied";

  const gtag =
    window.gtag ??
    function () {
      window.dataLayer = window.dataLayer || [];
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };

  gtag("consent", "update", {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
  });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "cookie_consent_update" });
}

export function readConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.analytics !== "boolean" ||
      typeof parsed?.marketing !== "boolean"
    ) {
      return null;
    }
    const updatedAt = Number(parsed.updatedAt);
    if (!updatedAt || Date.now() - updatedAt > CONSENT_MAX_AGE_MS) {
      window.localStorage.removeItem(CONSENT_KEY);
      return null;
    }
    return {
      technical: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveConsent(prefs: CookiePrefs): CookieConsent {
  const consent: CookieConsent = {
    technical: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // storage bloqueado: la decisión solo vive en esta sesión
  }
  updateGtagConsent(consent);
  window.dispatchEvent(
    new CustomEvent<CookieConsent>(CONSENT_CHANGE_EVENT, { detail: consent }),
  );
  return consent;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
