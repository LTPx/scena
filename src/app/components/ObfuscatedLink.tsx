"use client";

import { useEffect, useState } from "react";

interface Props {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export default function ObfuscatedLink({
  href,
  className,
  style,
  children,
}: Props) {
  const encoded = href.startsWith("b64:");
  const [real, setReal] = useState<string | undefined>(
    encoded ? undefined : href,
  );

  useEffect(() => {
    if (!encoded) return;
    try {
      setReal(atob(href.slice(4)));
    } catch {}
  }, [href, encoded]);

  return (
    <a href={real} className={className} style={style}>
      {children}
    </a>
  );
}
