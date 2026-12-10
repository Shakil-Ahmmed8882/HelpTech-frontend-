"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

interface PostImageProps {
  src?: string | null;
  alt?: string;
  sizes?: string;
  className?: string;
  /** Shown when there is no src, or when the image fails to load. */
  fallback: ReactNode;
}

// Fills its (relative, overflow-hidden) parent. Swaps to `fallback` when the URL is missing or
// broken, so a dead image link never shows the browser's broken-image icon.
export default function PostImage({ src, alt = "", sizes, className = "object-cover", fallback }: PostImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) return <>{fallback}</>;

  return (
    <Image
      alt={alt}
      className={className}
      fill
      onError={() => setFailed(true)}
      sizes={sizes}
      src={src}
      unoptimized
    />
  );
}
