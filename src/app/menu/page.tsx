import type { Metadata } from "next";
import { menuCategories, menuItems, restaurantInfo, SITE_URL } from "@/data/restaurant";
import MenuBrowser from "@/components/MenuBrowser";

export const metadata: Metadata = {
  title:
    "Full Veg Menu — 91 Sabji, Paneer, Dal, Roti & Thali | Jhotwara, Vidyadhar Nagar & Benar Rd Jaipur",
  description:
    "Browse 91 pure vegetarian dishes at Shree Ram Pavitra Bhojanalaya near Jhotwara, Vidyadhar Nagar (Vidhyadhar Nagar) & Benar Rd, Jaipur: Shahi Paneer, Kadai Paneer, Dal Makhani, Dal Baati, Sev Tamatar, Aloo Gobi, Tandoori Roti, Butter Naan & Rajasthani Thali.",
  keywords: [
    "Shree Ram Pavitra Bhojanalaya Menu",
    "Pure Veg Menu Jhotwara Jaipur",
    "Paneer Sabji Vidyadhar Nagar",
    "Dal Baati Rajasthani Thali Benar Road",
    "Veg Dhaba Menu Jaipur",
  ],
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
            Every dish is prepared fresh to order in our pure vegetarian kitchen — loved by guests from Benar Road, Sarna Doongar, Jhotwara, Vidyadhar Nagar, Niwaru Road &amp; Jaipur.
          </p>
        </div>

        <MenuBrowser />

        <section className="mt-14 rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
            Pure Vegetarian Dining &amp; Fresh Sabji Menu Near Jhotwara, Vidyadhar Nagar &amp; Benar Road
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            Looking for authentic homemade taste, a hygienic pure veg bhojanalaya, or a family-friendly dhaba near you in Jaipur? Visit{" "}
            <strong className="text-foreground">Shree Ram Pavitra Bhojanalaya</strong> on Benar Road, Sarna Doongar for hot Tandoori &amp; Tawa Roti, Paneer Butter Masala, Kadai Paneer, Shree Ram Special Paneer, Malai Kofta, Kaju Curry, Sev Tamatar, Dal Baati, Gatta Masala, Jeera Rice, Boondi Raita, Sweet Lassi, and wholesome Rajasthani Thalis — open daily from 11:00 AM to 11:40 PM.
          </p>
        </section>
      </div>
    </div>
  );
}
