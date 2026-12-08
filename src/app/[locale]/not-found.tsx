"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main
      data-header-theme="light"
      className="flex min-h-[100dvh] w-full flex-col items-start justify-center bg-[#F6F5F1] px-6 md:px-10"
    >
      <div className="mx-auto w-full max-w-[880px]">
        <p className="legal-title">404</p>
        <h1 className="headline-2 mt-6 text-[#A89572]">{t("title")}</h1>
        <p className="paragraph-footer mt-4 max-w-[480px] !text-[#A89572]">
          {t("description")}
        </p>
        <Link href="/" className="btn-gellix mt-8">
          {t("button")}
        </Link>
      </div>
    </main>
  );
}
