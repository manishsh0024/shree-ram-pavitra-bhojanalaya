import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Clock, Leaf, MapPin, ArrowRight } from "lucide-react";
import { restaurantInfo, SITE_URL } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Our Story & 35+ Year Heritage | Pure Veg Bhojanalaya Jaipur",
  description:
    "Discover the 35+ year journey of Shree Ram Pavitra Bhojanalaya on Benar Rd, Sarna Doongar, Jaipur — serving Jhotwara, Vidyadhar Nagar & Niwaru Road with pure vegetarian 'Pavitra' dining and family hospitality.",
  alternates: {
    canonical: "/about",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Our Story", item: `${SITE_URL}/about` },
  ],
};

export default function AboutPage() {
  return (
    <div className="golden-hour-glow py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-deep">
            Serving Since 35+ Years
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Our Story &amp; Pure Veg Promise
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Rooted in tradition, guided by cleanliness, and loved by families across Jaipur and Benar Road.
          </p>
        </div>

        {/* Story Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5 rounded-3xl border border-border bg-surface p-7 sm:p-9 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              {restaurantInfo.name} — {restaurantInfo.englishName}
            </h2>
            {restaurantInfo.fullDescription.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <Link
                href="/menu"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white shadow-lg">
              <Image
                src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041987/familyhall_qbpvdj.jpg"
                alt="Family dining hall at Shree Ram Pavitra Bhojanalaya"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white shadow-lg">
              <Image
                src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg"
                alt="Exterior of Shree Ram Pavitra Bhojanalaya"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Values */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: "35+ Years Legacy",
              desc: "Over three decades of consistent, authentic vegetarian recipes.",
            },
            {
              icon: Leaf,
              title: "100% Pure Vegetarian",
              desc: "Dedicated vegetarian kitchen upholding sacred 'Pavitra' standards.",
            },
            {
              icon: Clock,
              title: "Cooked Fresh Daily",
              desc: "Prepared to order from 11:00 AM to 11:40 PM every single day.",
            },
            {
              icon: MapPin,
              title: "Prime Highway Access",
              desc: "Located on Benar Rd, Sarna Doongar with convenient parking.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-border bg-surface p-6 text-center shadow-xs"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Location Card */}
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                Visit Our Restaurant
              </h2>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">
                    {restaurantInfo.contact.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Opening Hours</p>
                  <p className="text-sm text-muted-foreground">
                    {restaurantInfo.contact.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="aspect-video overflow-hidden rounded-2xl border border-border bg-secondary">
              <iframe
                src={restaurantInfo.contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shree Ram Pavitra Bhojanalaya Location Map"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
