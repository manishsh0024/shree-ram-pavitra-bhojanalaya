import type { Metadata } from "next";
import { menuCategories, menuItems, restaurantInfo, SITE_URL } from "@/data/restaurant";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu — 91 Pure Vegetarian Dishes",
  description:
    "Explore the complete pure vegetarian menu of Shree Ram Pavitra Bhojanalaya: Paneer Specials, Masala Specials, Seasonal Sabji, Tawa & Tandoori Roti, Rice, Raita, Lassi & Rajasthani Thalis.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: `Menu | ${restaurantInfo.englishName}`,
    description:
      "Browse all 91 authentic pure vegetarian Indian & Rajasthani dishes crafted fresh daily.",
    url: `${SITE_URL}/menu`,
  },
};

const menuJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Menu", item: `${SITE_URL}/menu` },
      ],
    },
    {
      "@type": "Menu",
      name: `${restaurantInfo.englishName} Pure Vegetarian Menu`,
      url: `${SITE_URL}/menu`,
      hasMenuSection: menuCategories
        .filter((cat) => cat !== "All")
        .map((cat) => ({
          "@type": "MenuSection",
          name: cat,
          hasMenuItem: menuItems
            .filter((item) => item.category === cat)
            .map((item) => ({
              "@type": "MenuItem",
              name: `${item.englishName} (${item.name})`,
              description: item.description,
              suitableForDiet: "https://schema.org/VegetarianDiet",
            })),
        })),
    },
  ],
};

export default function MenuPage() {
  return (
    <div className="golden-hour-glow py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-deep">
            100% Pure Vegetarian Menu
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Our Complete Menu
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Every dish is prepared fresh to order in our pure vegetarian kitchen using traditional spices and trusted ingredients.
          </p>
        </div>

        <MenuBrowser />
      </div>
    </div>
  );
}
