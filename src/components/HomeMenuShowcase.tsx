"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  menuItems,
  categoryLabels,
  type MenuCategory,
} from "@/data/restaurant";
import DishImage from "./DishImage";

const previewCategories: MenuCategory[] = [
  "Paneer Special",
  "Mashala Special",
  "Thali",
  "Roti/Nan/Paratha",
];

export default function HomeMenuShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>("Paneer Special");

  const items = menuItems
    .filter((item) => item.category === activeCategory)
    .slice(0, 8);

  return (
    <div className="space-y-8">
      {/* Category Pills (Single-row swipeable on mobile, centered on desktop) */}
      <div
        role="tablist"
        aria-label="Menu category preview"
        className="flex items-center gap-2.5 overflow-x-auto pb-1.5 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
      >
        {previewCategories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-11 shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-primary text-white shadow-sm"
                  : "border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {categoryLabels[cat]}
            </button>
          );
        })}
      </div>

      {/* Editorial 2-Column Native Menu List with Larger Framed Dish Imagery (No Prices) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/menu?category=${encodeURIComponent(item.category)}`}
            className="group flex items-center gap-4 rounded-3xl border border-border bg-surface p-3 sm:p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-secondary ring-1 ring-border/70">
              <DishImage
                src={item.image}
                alt={`${item.englishName} (${item.name})`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border border-emerald-700"
                  title="100% Pure Vegetarian"
                  aria-label="Pure Vegetarian"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-700" />
                </span>
                <h3 className="truncate font-serif text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
              </div>
              <p className="text-xs font-semibold text-primary-deep mt-0.5">
                {item.englishName}
              </p>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center pt-2">
        <Link
          href="/menu"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary"
        >
          <span>Explore All {menuItems.length} Pure Veg Dishes</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
