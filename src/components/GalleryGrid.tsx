"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function GalleryGrid() {
  const images = restaurantInfo.galleryImages;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, images.length]);

  const activeImage = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-2 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${
                item.isPortraitPoster ? "bg-[#b81d13]" : "bg-secondary"
              }`}
            >
              <Image
                src={item.url}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`${
                  item.isPortraitPoster
                    ? "object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    : `object-cover ${item.focalClass ?? "object-center"} transition-transform duration-500 group-hover:scale-105`
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
              <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-foreground shadow-xs opacity-90 lg:opacity-0 transition-opacity duration-200 lg:group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <span className="inline-block rounded-full bg-primary-dark px-3 py-1 text-[11px] font-semibold shadow-xs">
                  {item.tag}
                </span>
                <h2 className="mt-1.5 font-serif text-lg font-bold leading-snug">
                  {item.title}
                </h2>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeImage.url}
                alt={activeImage.alt}
                fill
                className="object-contain"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + images.length) % images.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-primary cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % images.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-primary cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between px-6 py-4 bg-surface">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeImage.tag}
                </span>
                <p className="font-serif text-lg font-bold text-foreground">
                  {activeImage.title}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">
                {(selectedIndex ?? 0) + 1} / {images.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
