"use client";

import { useEffect, useState } from "react";

interface Props {
  encoded: string;
  className?: string;
}

export default function ObfuscatedEmail({ encoded, className }: Props) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      setEmail(atob(encoded));
    } catch {
      setEmail(null);
    }
  }, [encoded]);

  if (!email) return <span className={className}>&nbsp;</span>;

  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
