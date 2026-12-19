"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, wrap } from "framer-motion";
import Image from "next/image";
import { ShowroomPageWp } from "../../_interfaces/wordpress-components";
import Grid, { COLS } from "../layout/Grid";
import { getAspectRatio } from "../Gallery/aspect";
import GlassButton from "../GlassButton";
import ObfuscatedHtml from "../ObfuscatedHtml";

interface Props {
  data: ShowroomPageWp;
  speed?: number;
}

const ITEM_WIDTH_CLASS = "min-w-[220px] max-w-[95vw] md:max-w-[80vw]";
const GAP_PX = 8;

export default function ShowroomsSectionDesktop({ data, speed = 0.6 }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [setWidth, setSetWidth] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState(0);

  const baseImages = useMemo(() => {
    const galleries = data?.galleries ?? [];
    const current = galleries[selectedLocation];
    return current && current.length ? current : (galleries[0] ?? []);
  }, [data?.galleries, selectedLocation]);

  const track = useMemo(() => [...baseImages, ...baseImages], [baseImages]);

  const offset = useMotionValue(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setSetWidth((trackRef.current.scrollWidth + GAP_PX) / 2);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [baseImages]);

  useEffect(() => {
    offset.set(0);
  }, [selectedLocation, offset]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      offset.set(offset.get() + e.deltaY * speed);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [offset, speed]);

  const x = useTransform(offset, (v) =>
    setWidth ? wrap(-setWidth, 0, -v) : 0,
  );

  if (!data) return null;

  const activeLocation = data.locations[selectedLocation];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background font-gellix">
      <motion.div
        key={selectedLocation}
        ref={trackRef}
        style={{ x, columnGap: GAP_PX }}
        className="flex h-full items-center will-change-transform"
      >
        {track.map((item, index) => {
          const image = item.image;
          if (!image?.url) return null;

          const aspectRatio = getAspectRatio(image, item.aspect);

          return (
            <div
              key={`${image.url}-${index}`}
              className={`relative h-full flex-shrink-0 ${ITEM_WIDTH_CLASS}`}
              style={{ aspectRatio }}
            >
              <Image
                src={image.url}
                alt={image.alt ?? ""}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 85vw, 45vw"
                className="object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/20" />
            </div>
          );
        })}
      </motion.div>

      <Grid className="pointer-events-none absolute inset-x-0 top-0 py-[25px]">
        <div className={`${COLS.content} pointer-events-auto text-white`}>
          <h2 className="headline-1 mb-4">{data.title}</h2>

          <div className="flex items-center gap-2 mb-4">
            {data.locations.map((location, index) => {
              const isActive = index === selectedLocation;

              return (
                <GlassButton
                  key={location.label}
                  onClick={() => setSelectedLocation(index)}
                  active={isActive}
                  variant="light"
                >
                  {location.label}
                </GlassButton>
              );
            })}
          </div>

          <ObfuscatedHtml
            className="font-sans font-normal text-[20px] leading-[120%] tracking-normal text-[#F6F5F1] [&_a]:underline"
            html={activeLocation.contact}
          />
        </div>
      </Grid>

      <Grid className="pointer-events-none absolute inset-x-0 bottom-0 py-10">
        <div className={`${COLS.wideText} pointer-events-auto text-white`}>
          <div
            className="headline-1 text-[#F6F5F1]"
            dangerouslySetInnerHTML={{ __html: activeLocation.description }}
          />
        </div>
      </Grid>
    </section>
  );
}
