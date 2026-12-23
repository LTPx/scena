"use client";

import { ProjectContentBlockWp } from "@/app/_interfaces/wordpress-components";
import { Cover } from "../Cover";
import Grid, {
  clampStartCol,
  COLS,
  PROJECT_IMAGE_ASPECT,
  PROJECT_IMAGE_SPAN,
} from "../layout/Grid";
import ScrollZoomImage from "../ScrollZoomImage";
// import GlassButton from "../GlassButton";
import FeaturedProjects from "../FeaturedProjects";
import { ProjectDetailProps, useProjectDetail } from "./useProjectDetail";
import { useTranslations } from "next-intl";

function ContentBlock({
  block,
  imageIndex,
}: {
  block: ProjectContentBlockWp;
  imageIndex: number;
}) {
  switch (block.type) {
    case "image": {
      const span = PROJECT_IMAGE_SPAN[block.orientation];
      const aspectRatio = PROJECT_IMAGE_ASPECT[block.orientation];
      const startCol = clampStartCol(block.start_col, block.orientation);
      const spacing = imageIndex === 0 ? "mt-[150px]" : "mt-[200px]";

      return (
        <ScrollZoomImage
          src={block.image.url}
          alt={block.image.alt}
          startCol={startCol}
          span={span}
          aspectRatio={aspectRatio}
          className={spacing}
        />
      );
    }

    default:
      return null;
  }
}

export default function ProjectDetailPageDesktop({ data }: ProjectDetailProps) {
  useProjectDetail(data);
  const t = useTranslations("Projects");
  let imageCount = 0;

  const heroVideo = data.hero_video?.url
    ? {
        url: data.hero_video.url,
        mobileUrl: data.hero_video_mobile?.url,
        posterUrl: data.hero_video_poster?.url ?? data.hero_image?.url,
        posterAlt: data.hero_video_poster?.alt ?? data.title,
      }
    : undefined;

  return (
    <article data-header-theme="light" className="w-full">
      <div data-header-theme="dark">
        <Cover img={data.hero_image.url} heroVideo={heroVideo}>
          <Grid className="absolute inset-x-0 top-[24px] w-full items-center">
            <h1 className={`${COLS.projectsTitle} headline-1 text-[#F6F5F1]`}>
              {data.title}
            </h1>

            {/* <div
              className={`${COLS.projectFilters} flex w-fit flex-wrap items-center gap-2`}
            >
              {data.categories.map((cat) => (
                <GlassButton key={cat.id} href={`/projects?filter=${cat.slug}`}>
                  {cat.name}
                </GlassButton>
              ))}
            </div> */}
          </Grid>
        </Cover>
      </div>

      <Grid className="gap-y-0 py-24">
        <div className={`${COLS.projectMeta} flex flex-col gap-1`}>
          <div className={`${COLS.projectMeta} flex flex-col gap-1`}>
            {(Array.isArray(data.information) ? data.information : []).map(
              (item) => (
                <p
                  key={item.label}
                  className="font-[Gellix] text-[16px] font-normal not-italic leading-[135%] tracking-[0%] text-[#A89572]"
                >
                  {item.label}: {item.value}
                </p>
              ),
            )}
          </div>
        </div>

        <div className={`${COLS.projectContent} flex flex-col gap-[70px]`}>
          <h2 className="headline-1 text-[#A89572] mt-[-6px]">
            {data.headline}
          </h2>
          <div
            className="font-[Gellix] text-[16px] font-normal not-italic leading-[135%] tracking-[0%] text-[#A89572]"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        </div>

        {data.content.map((block, index) => {
          const imageIndex = block.type === "image" ? imageCount++ : 0;
          return (
            <ContentBlock key={index} block={block} imageIndex={imageIndex} />
          );
        })}
      </Grid>

      <FeaturedProjects
        projects={data.other_projects}
        title={t("otherProjects")}
        animateEntrance={false}
      />
    </article>
  );
}
