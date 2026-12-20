import type { Metadata } from "next";
import { menuCategories, menuItems, preOrderItems, restaurantInfo, SITE_URL } from "@/data/restaurant";
import MenuBrowser from "@/components/MenuBrowser";
import DishImage from "@/components/DishImage";
import { MessageCircle, Phone, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Veg Menu: 91 Sabji, Paneer & Thali",
  description:
    "91 daily pure veg dishes on Benar Rd, Jaipur: Shahi Paneer, Dal Makhani & Thali. Pre-order Dal Baati Churma & Puri Sabji for 20+ guests.",
  keywords: [
    "Shree Ram Pavitra Bhojanalaya Menu",
    "Pure Veg Menu Jhotwara Jaipur",
    "Paneer Sabji Vidyadhar Nagar",
    "Dal Baati Churma Pre-Order Jaipur",
    "Puri Sabji Bulk Order Jaipur",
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

        {/* Pre-Order & Bulk Orders Section (20+ Guests, No Prices) */}
        <section
          id="bulk-orders"
          className="mt-14 rounded-3xl border border-primary/25 bg-secondary/45 p-6 sm:p-8 shadow-xs"
        >
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-deep border border-border">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Advance Order Only • 20+ Guests
              </span>
              <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-bold text-foreground">
                Pre-Order &amp; Bulk Catering Specials
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Made fresh exclusively on advance booking for 20 or more people (not kept ready daily walk-in) — ideal for family gatherings, pujas, parties, office meals &amp; bhandaras.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${restaurantInfo.contact.phone}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-deep"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call to Book</span>
              </a>
              <a
                href={`https://wa.me/${restaurantInfo.contact.phoneRaw}?text=${encodeURIComponent(
                  "Namaste! I want to inquire about a bulk pre-order (20+ guests) for Dal Baati Churma / Puri Sabji."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/35 bg-surface px-5 py-2.5 text-sm font-semibold text-primary-deep transition-colors hover:bg-primary-dark hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {preOrderItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xs sm:flex-row"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-secondary sm:w-52 sm:aspect-auto">
                  <DishImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-primary-dark px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                    {item.minGuests}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center px-3.5 pb-3 pt-4 sm:py-3 sm:px-5">
                  <span className="mb-1.5 inline-block w-fit rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary-deep">
                    {item.badge}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-wide text-primary-dark">
                    {item.englishName}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
            Pure Vegetarian Dining &amp; Fresh Sabji Menu Near Jhotwara, Vidyadhar Nagar &amp; Benar Road
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            Looking for authentic homemade taste, a hygienic pure veg bhojanalaya, or a family-friendly dhaba near you in Jaipur? Visit{" "}
            <strong className="text-foreground">Shree Ram Pavitra Bhojanalaya</strong> on Benar Road, Sarna Doongar for hot Tandoori &amp; Tawa Roti, Paneer Butter Masala, Kadai Paneer, Shree Ram Special Paneer, Malai Kofta, Kaju Curry, Sev Tamatar, Gatta Masala, Jeera Rice, Boondi Raita, Sweet Lassi, and wholesome Rajasthani Thalis — open daily from 11:00 AM to 11:45 PM. For groups of <strong className="text-foreground">20+ guests</strong>, we also prepare <strong className="text-foreground">Dal Baati Churma</strong>, <strong className="text-foreground">Puri Sabji</strong>, and custom bulk meals on advance order.
          </p>
        </section>
      </div>
    </div>
  );
}
