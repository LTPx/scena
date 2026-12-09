"use client";

import { useEffect, useState } from "react";

interface Props {
  videoUrl: string;
  videoMobileUrl?: string;
  posterUrl?: string;
  posterAlt?: string;
  className?: string;
}

export default function ProjectHeroVideo({
  videoUrl,
  videoMobileUrl,
  posterUrl,
  posterAlt = "",
  className = "",
}: Props) {
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reducedMotion !== false) {
    return posterUrl ? (
      <img src={posterUrl} alt={posterAlt} className={className} />
    ) : null;
  }

  return (
    <video
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={posterUrl}
      aria-hidden="true"
    >
      {videoMobileUrl && (
        <source
          src={videoMobileUrl}
          type="video/mp4"
          media="(max-width: 1023px)"
        />
      )}
      <source src={videoUrl} type="video/mp4" />
    </video>
  );
}
