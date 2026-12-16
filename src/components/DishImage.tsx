"use client";

import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function DishImage({
  src,
  alt,
  className = "",
  priority = false,
}: DishImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-secondary via-muted to-secondary text-primary-deep/75 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed
          className="h-8 w-8 mb-1.5 text-primary/70"
          aria-hidden="true"
        />
        <span className="text-xs font-semibold px-3 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-secondary overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src)}
        className={className}
      />
    </div>
  );
}
