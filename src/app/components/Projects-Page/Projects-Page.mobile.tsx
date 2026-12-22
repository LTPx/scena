"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
// import GlassButton from "../GlassButton";
import { ProjectsPageProps, useProjectsFilter } from "./useProjectsFilter";
import { getAspectRatioNumber } from "../Gallery/aspect";
import { useTranslations } from "next-intl";

const IMAGE_OVERLAY_GRADIENT =
  "linear-gradient(180deg, rgba(255, 255, 255, 0) 67.85%, rgba(0, 0, 0, 0.4) 100%)";

const FILTERS_FADE_GRADIENT = `linear-gradient(180deg,
  rgba(246, 245, 241, 1) 0%,
  rgba(246, 245, 241, 0.94) 12%,
  rgba(246, 245, 241, 0.82) 25%,
  rgba(246, 245, 241, 0.62) 40%,
  rgba(246, 245, 241, 0.4) 55%,
  rgba(246, 245, 241, 0.2) 70%,
  rgba(246, 245, 241, 0.07) 85%,
  rgba(246, 245, 241, 0) 100%)`;
const FILTERS_FADE_HEIGHT_PX = 88;

const GAP_PX = 10;

const CARD_RATIO = 360 / 240;

function getNaturalRatio(image: unknown, aspect: unknown): number {
  const img = image as { width?: number | string; height?: number | string };
  const w = Number(img?.width);
  const h = Number(img?.height);
  if (w > 0 && h > 0) return w / h;

  return getAspectRatioNumber(image as any, aspect as any);
}

export default function ProjectsPageMobile({
  data,
  initialFilter,
}: ProjectsPageProps) {
  const { activeFilter, setActiveFilter, filteredProjects } = useProjectsFilter(
    data,
    initialFilter,
  );

  const t = useTranslations("Projects");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isFirstFilterRun = useRef(true);

  const handleFilterChange = (slug: string) => {
    if (slug === activeFilter) return;
    setActiveFilter(slug);
  };

  useEffect(() => {
    if (isFirstFilterRun.current) {
      isFirstFilterRun.current = false;
      return;
    }

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const target = Math.max(
      0,
      wrapper.getBoundingClientRect().top + window.scrollY,
    );

    if (window.scrollY > target) {
      window.scrollTo({ top: target, behavior: "auto" });
    }
  }, [activeFilter]);

  return (
    <div
      ref={wrapperRef}
      data-header-theme="light"
      className="relative isolate z-0 pb-[40px]"
    >
      <div className="sticky top-0 z-20 bg-[#F6F5F1] pt-[80px]">
        <h1 className="heading-header-label">{t("title")}</h1>

        {/* <div className="relative flex flex-wrap items-center gap-2 px-[16px] pb-[4px]">
          {data.filters.map((filter) => {
            const isActive = activeFilter === filter.slug;
            return (
              <button
                key={filter.slug}
                type="button"
                onClick={() => handleFilterChange(filter.slug)}
                className={`btn-gellix whitespace-nowrap ${
                  isActive ? "btn-gellix-active" : "btn-gellix-default"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div> */}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)]"
          style={{
            height: FILTERS_FADE_HEIGHT_PX,
            background: FILTERS_FADE_GRADIENT,
          }}
        />
      </div>

      <div
        className="flex flex-col px-[16px]"
        style={{ gap: GAP_PX /* , paddingTop: FILTERS_FADE_HEIGHT_PX */ }}
      >
        {filteredProjects.map((item, index) => {
          const image = item.feature_image;
          if (!image?.url) return null;

          const ratio = getNaturalRatio(image, (item as any).aspect);

          const sizeFactor = Math.max(1, ratio / CARD_RATIO);

          return (
            <div
              key={item.project}
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: CARD_RATIO }}
            >
              <Link
                href={`/projects/${item.slug}`}
                aria-label={item.title}
                className="absolute inset-0 block"
              >
                <Image
                  src={image.url}
                  alt={image.alt || item.title}
                  fill
                  sizes={`calc((100vw - 32px) * ${sizeFactor})`}
                  priority={index === 0}
                  className="object-cover object-center"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{ background: IMAGE_OVERLAY_GRADIENT }}
                />
              </Link>

              {/* {item.categories?.length > 0 && (
                <div className="hide-scrollbar absolute inset-x-0 top-[16px] z-10 flex gap-2 overflow-x-auto px-[14px]">
                  {item.categories.map((cat) => (
                    <GlassButton
                      key={cat.id}
                      className="shrink-0 whitespace-nowrap"
                      onClick={() => handleFilterChange(cat.slug)}
                    >
                      {cat.name}
                    </GlassButton>
                  ))}
                </div>
              )} */}

              <h2 className="pointer-events-none absolute bottom-[16px] left-[14px] right-[14px] font-[Gellix] text-[30px] font-normal not-italic leading-none tracking-normal text-white">
                {item.title}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}
