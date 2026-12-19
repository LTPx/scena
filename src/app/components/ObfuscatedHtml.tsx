"use client";

import { useEffect, useRef } from "react";

interface Props {
  html: string;
  className?: string;
}

export default function ObfuscatedHtml({ html, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current
      ?.querySelectorAll<HTMLElement>("[data-obf-email]")
      .forEach((el) => {
        try {
          const email = atob(el.dataset.obfEmail ?? "");
          const a = document.createElement("a");
          a.href = `mailto:${email}`;
          a.textContent = email;
          el.replaceWith(a);
        } catch {}
      });
  }, [html]);

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
