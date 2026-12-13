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
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-secondary text-primary-deep/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8 mb-1.5 text-primary/70" aria-hidden="true" />
        <span className="text-xs font-medium px-3 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
