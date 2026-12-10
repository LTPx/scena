"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { Link } from "@/navigation";
import {
  CONSENT_OPEN_EVENT,
  readConsent,
  saveConsent,
  type CookiePrefs,
} from "./consent";

type Category = "technical" | "analytics" | "marketing";

const CATEGORIES: Category[] = ["technical", "analytics", "marketing"];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CookieBanner() {
  const t = useTranslations("Cookies");

  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({
    analytics: false,
    marketing: false,
  });
  const [baseline, setBaseline] = useState<CookiePrefs>({
    analytics: false,
    marketing: false,
  });

  const isDirty =
    prefs.analytics !== baseline.analytics ||
    prefs.marketing !== baseline.marketing;

  useEffect(() => {
    const saved = readConsent();
    if (saved) {
      setPrefs({ analytics: saved.analytics, marketing: saved.marketing });
    } else {
      setVisible(true);
    }

    const onOpen = () => {
      const current = readConsent();
      const next: CookiePrefs = current
        ? { analytics: current.analytics, marketing: current.marketing }
        : { analytics: false, marketing: false };
      setPrefs(next);
      setBaseline(next);
      setOpen(true);
      setVisible(true);
    };

    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  const decide = (next: CookiePrefs) => {
    saveConsent(next);
    setVisible(false);
    setOpen(false);
  };

  const acceptAll = () => decide({ analytics: true, marketing: true });
  const rejectAll = () => decide({ analytics: false, marketing: false });

  const openPanel = () => {
    setBaseline(prefs);
    setOpen(true);
  };

  const onPrimaryLeft = () => {
    if (!open) return openPanel();
    if (isDirty) decide(prefs);
  };

  const back = () => {
    const saved = readConsent();
    if (saved) {
      setPrefs({ analytics: saved.analytics, marketing: saved.marketing });
    }
    setOpen(false);
  };

  const toggle = (category: Exclude<Category, "technical">) =>
    setPrefs((p) => ({ ...p, [category]: !p[category] }));

  const btn = (active: boolean) =>
    `btn-cookie cursor-pointer lg:flex-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A89572] ${
      active
        ? "btn-cookie-active enabled:hover:bg-[#968462]"
        : "btn-cookie-default enabled:hover:bg-[#A89572] enabled:hover:text-white"
    }`;

  const rich = {
    em: (chunks: React.ReactNode) => <em className="italic">{chunks}</em>,
    link: (chunks: React.ReactNode) => (
      <Link
        href="/cookie-policy"
        className="underline underline-offset-2 transition-opacity hover:opacity-60"
      >
        {chunks}
      </Link>
    ),
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          key="cookie-banner"
          aria-label={t("ariaLabel")}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-x-[15px] bottom-[15px] z-[100] max-h-[calc(100dvh-30px)] overflow-y-auto rounded-[34px] bg-[#F6F5F1] px-4 py-[5px] font-sans lg:px-[23px] lg:py-0 text-[#A89572] lg:inset-x-[27px] lg:bottom-[27px] lg:max-h-[calc(100dvh-54px)]"
        >
          <div className="grid grid-cols-1 gap-y-5 py-5 lg:grid-cols-[264px_1fr_auto] lg:items-center lg:gap-y-0 lg:py-[18px]">
            <div className="relative lg:contents">
              <p
                className={`font-[Gellix] text-[20px] font-normal not-italic leading-[100%] tracking-normal lg:col-start-1 lg:row-start-1 lg:pr-6 ${
                  open ? "max-lg:pr-20" : ""
                }`}
              >
                {t.rich("title", rich)}
              </p>

              {open ? (
                <p className="font-[Gellix] text-[20px] font-normal not-italic leading-[100%] tracking-normal lg:col-start-2 lg:row-start-1">
                  {t.rich("chooseTitle", rich)}
                </p>
              ) : (
                <div className="mt-3 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:pr-6">
                  <p className="font-[Gellix] text-[16px] font-normal not-italic leading-[135%] tracking-normal text-[#A89572]/90">
                    {t.rich("description", rich)}
                  </p>
                </div>
              )}

              {open && (
                <button
                  type="button"
                  onClick={back}
                  className="cursor-pointer absolute right-0 top-0 text-[14px] leading-[120%] underline underline-offset-4 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A89572] lg:hidden"
                >
                  {t("back")}
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="categories"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden lg:col-span-2 lg:col-start-2 lg:row-start-2"
                >
                  <div className="flex flex-col gap-3 lg:gap-[18px] lg:pt-4">
                    {CATEGORIES.map((category) => {
                      const locked = category === "technical";
                      const checked = locked || prefs[category];

                      return (
                        <button
                          key={category}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          disabled={locked}
                          onClick={() => !locked && toggle(category)}
                          className="cursor-pointer flex w-full items-start gap-7 rounded-[24px] bg-white p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A89572] disabled:cursor-default lg:items-center lg:py-[18px]"
                        >
                          <span
                            aria-hidden
                            className={`size-[35px] shrink-0 rounded-full transition-colors duration-200 ${
                              checked ? "bg-[#A89572]" : "bg-[#F6F5F1]"
                            }`}
                          />
                          <span className="flex flex-1 flex-col gap-1 lg:flex-row lg:items-center lg:gap-0">
                            <span className="font-[Gellix] text-[20px] font-normal not-italic leading-[100%] tracking-normal lg:w-[190px] lg:shrink-0">
                              {t(`${category}.title`)}
                            </span>
                            <span className="font-[Gellix] text-[16px] font-normal not-italic leading-[135%] tracking-normal text-[#A89572]/80 lg:flex-1">
                              {t(`${category}.description`)}
                            </span>
                            {locked && (
                              <span className="mt-2 self-start whitespace-nowrap rounded-full border-[0.5px] border-[#A89572] px-3 py-[6px] text-[12px] leading-none lg:ml-4 lg:mt-0 lg:self-center">
                                {t("alwaysActive")}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex w-full flex-wrap gap-2 lg:col-start-3 lg:row-start-1 lg:w-auto lg:flex-nowrap lg:items-center lg:justify-end">
              {open && (
                <button
                  type="button"
                  onClick={back}
                  className="cursor-pointer  mr-2 hidden whitespace-nowrap text-[14px] leading-[100%] underline underline-offset-4 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A89572] lg:inline-block"
                >
                  {t("back")}
                </button>
              )}
              <button
                type="button"
                onClick={onPrimaryLeft}
                disabled={open && !isDirty}
                className={`${btn(open && isDirty)} transition-[opacity,background-color,color] duration-200 disabled:cursor-not-allowed disabled:text-[#A89572]/60`}
                aria-label={open ? t("save") : undefined}
              >
                {open ? (
                  <>
                    <span className="lg:hidden">{t("saveShort")}</span>
                    <span className="hidden lg:inline">{t("save")}</span>
                  </>
                ) : (
                  t("configure")
                )}
              </button>

              <button type="button" onClick={rejectAll} className={btn(false)}>
                {t("reject")}
              </button>

              <button type="button" onClick={acceptAll} className={btn(!open)}>
                {t("accept")}
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
