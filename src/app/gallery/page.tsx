import type { Metadata } from "next";
import { restaurantInfo, SITE_URL } from "@/data/restaurant";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Dining Halls & Photo Gallery",
  description:
    "View family dining halls, open-air evening seating & highway parking at Shree Ram Pavitra Bhojanalaya, Benar Rd near Jhotwara & Vidyadhar Nagar, Jaipur.",
  alternates: {
    canonical: "/gallery",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Gallery", item: `${SITE_URL}/gallery` },
  ],
};

export default function GalleryPage() {
  return (
    <div className="golden-hour-glow py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-deep">
            Ambiance &amp; Spaces
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Our Dining Spaces &amp; Gallery
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Click any photo to view it full screen. Enjoy comfortable family halls, open-air seating, and welcoming hospitality at {restaurantInfo.englishName}.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  );
}
