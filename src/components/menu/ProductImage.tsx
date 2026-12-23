"use client";

import Image from "next/image";
import { useState } from "react";
import { localDairyPhoto } from "./dairy";

export default function ProductImage({ url, title, sizes, eager = false }: {
  url?: string | null;
  title: string;
  sizes: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!url || failed === url) {
    return <span className="flex h-full items-center justify-center bg-blue-50 text-sm text-slate-600">Photo unavailable</span>;
  }

  return (
    <Image
      src={localDairyPhoto(url)}
      alt={title}
      fill
      unoptimized
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(url)}
      className="object-cover"
    />
  );
}
