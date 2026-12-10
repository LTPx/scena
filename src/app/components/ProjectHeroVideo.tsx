"use client";

import { useEffect, useRef, useState } from "react";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 1023px)");

    setReducedMotion(rm.matches);

    setSrc(mobile.matches && videoMobileUrl ? videoMobileUrl : videoUrl);

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    rm.addEventListener("change", onChange);
    return () => rm.removeEventListener("change", onChange);
  }, [videoUrl, videoMobileUrl]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !src) return;

    v.muted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.play().catch(() => {});
  }, [src, reducedMotion]);

  if (reducedMotion !== false || !src) {
    return posterUrl ? (
      <img src={posterUrl} alt={posterAlt} className={className} />
    ) : null;
  }

  return (
    <video
      ref={videoRef}
      key={src}
      src={src}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={posterUrl}
      aria-hidden="true"
    />
  );
}
