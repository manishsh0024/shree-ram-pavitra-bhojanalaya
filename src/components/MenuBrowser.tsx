"use client";

import { useMemo, useState } from "react";
import { Search, X, Utensils, MessageCircle } from "lucide-react";
import {
  menuCategories,
  categoryLabels,
  menuItems,
  restaurantInfo,
  type MenuCategory,
} from "@/data/restaurant";
import DishImage from "./DishImage";

export default function MenuBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | MenuCategory>("All");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: menuItems.length };
    for (const item of menuItems) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search + Pure Veg Notice Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-4 sm:p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes in Hindi or English (e.g. Paneer, Thali, Dal, Roti)..."
            aria-label="Search menu dishes"
            className="h-12 w-full rounded-full border border-border bg-background pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-primary/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-emerald-800">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
            100% Pure Vegetarian Kitchen
          </span>
          <a
            href={`https://wa.me/${restaurantInfo.contact.phoneRaw}?text=${encodeURIComponent(
              "Namaste! I would like to inquire about your menu / table availability."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-white transition-colors hover:bg-primary-dark"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Filter menu by category"
      >
        {menuCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-11 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 ${
                active
                  ? "bg-primary text-white font-semibold shadow-sm"
                  : "border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {categoryLabels[category]}{" "}
              <span
                className={`ml-1 text-xs ${
                  active ? "text-white/85" : "text-muted-foreground/80"
                }`}
              >
                ({categoryCounts[category] || 0})
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground px-1">
        <p>
          Showing <strong className="text-foreground">{filteredItems.length}</strong>{" "}
          dish{filteredItems.length !== 1 ? "es" : ""}
          {selectedCategory !== "All" && (
            <>
              {" "}
              in <strong className="text-primary-deep">{categoryLabels[selectedCategory]}</strong>
            </>
          )}
        </p>
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Dish Grid (Strictly NO Prices) */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <DishImage
                  src={item.image}
                  alt={`${item.englishName} (${item.name})`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  Pure Veg
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="mb-2 inline-block w-fit rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary-deep">
                  {categoryLabels[item.category]}
                </span>
                <h2 className="font-serif text-xl font-bold text-foreground leading-snug">
                  {item.name}
                </h2>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-primary">
                  {item.englishName}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-border bg-surface py-16 text-center">
          <Utensils className="mx-auto mb-3 h-10 w-10 text-primary/60" aria-hidden="true" />
          <h3 className="font-serif text-xl font-bold text-foreground">
            No matching dishes found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try searching with another dish name like &ldquo;Paneer&rdquo;, &ldquo;Dal&rdquo;, or &ldquo;Thali&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
