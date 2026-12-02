"use client";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";

interface Props {
  description: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export default function IntroDescriptionMobile({
  description,
  buttonLabel,
  buttonHref = "/projects",
}: Props) {
  const t = useTranslations("Home");
  const label = buttonLabel ?? t("viewProjects");

  const html = description
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\s*\n\s*/g, " ")
    .trim();

  return (
    <div data-header-theme="light" className="px-[15px] pt-[30px] pb-[10px]">
      <div
        className="
          heading-section-title
          text-[#a89572]
          [&>p]:inline
        "
      >
        <span dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <Link href={buttonHref} className="btn-gellix mt-6">
        {label}
      </Link>
    </div>
  );
}
