import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronDown,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import {
  jaipurServiceAreas,
  localFaqs,
  menuItems,
  preOrderItems,
  restaurantInfo,
} from "@/data/restaurant";
import DishImage from "@/components/DishImage";
import HomeMenuShowcase from "@/components/HomeMenuShowcase";
import ContactForm from "@/components/ContactForm";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: localFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  const featuredDishes = menuItems.filter((item) => item.featured).slice(0, 6);
  const heroSignatures = [featuredDishes[0], featuredDishes[5]].filter(Boolean);
  const classicSignatures = featuredDishes.slice(1, 5);

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. Golden Hour Inspired Editorial Floating-Collage Hero */}
      <section className="relative golden-hour-glow border-b border-border/70">
        <div className="bg-warm-dots relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:py-24">
          {/* Desktop Floating Collage Cards (Golden Hour Reference) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block"
          >
            {/* Top-Left Card */}
            <div className="absolute left-6 top-12 w-48 -rotate-6 rounded-2xl border-4 border-white bg-white p-1.5 shadow-xl xl:left-8 xl:w-56">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041902/ramspecial_gzg6lo.png"
                  alt="Shree Ram Special Paneer"
                  fill
                  priority
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 text-center text-[11px] font-semibold text-foreground">
                Shree Ram Special Paneer
              </p>
            </div>

            {/* Bottom-Left Card */}
            <div className="absolute bottom-12 left-10 w-44 rotate-3 rounded-2xl border-4 border-white bg-white p-1.5 shadow-xl xl:left-14 xl:w-52">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041987/familyhall_qbpvdj.jpg"
                  alt="Family Dining Hall"
                  fill
                  priority
                  sizes="208px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 text-center text-[11px] font-semibold text-foreground">
                Family Dining Hall
              </p>
            </div>

            {/* Top-Right Card */}
            <div className="absolute right-6 top-14 w-48 rotate-6 rounded-2xl border-4 border-white bg-white p-1.5 shadow-xl xl:right-8 xl:w-56">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041946/outdoorseating_pqf7op.jpg"
                  alt="Open-Air Seating"
                  fill
                  priority
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <p className="mt-1.5 text-center text-[11px] font-semibold text-foreground">
                Open-Air Seating
              </p>
            </div>

            {/* Bottom-Right Card */}
            <div className="absolute bottom-12 right-10 w-44 -rotate-3 rounded-2xl border-4 border-white bg-white p-1.5 shadow-xl xl:right-14 xl:w-52">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041977/widefront_kn0h6f.jpg"
                  alt="Shree Ram Pavitra Bhojanalaya Front"
                  fill
                  priority
                  sizes="208px"
                  className="object-cover object-bottom"
                />
              </div>
              <p className="mt-1.5 text-center text-[11px] font-semibold text-foreground">
                Benar Rd, Jaipur
              </p>
            </div>
          </div>

          {/* Centered Editorial Core */}
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/25 bg-white p-1.5 shadow-md">
              <Image
                src="/images/logo.webp"
                alt={`${restaurantInfo.englishName} Official Logo`}
                width={88}
                height={88}
                unoptimized
                priority
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-secondary px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-deep">
              <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>100% Pure Vegetarian • Over 35 Years of Trust</span>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.15]">
              {restaurantInfo.name}
              <span className="mt-2 block text-xl font-semibold tracking-normal text-primary-dark sm:text-2xl lg:text-3xl">
                {restaurantInfo.englishName} &bull; Pure Veg Restaurant &amp; Dhaba
              </span>
            </h1>

            <p className="mt-3 font-serif text-lg font-semibold text-primary-deep sm:text-xl">
              Pure Vegetarian Flavors, Crafted Like Home — Jaipur&apos;s Trusted Bhojanalaya.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {restaurantInfo.shortDescription} Easily reachable from Jhotwara, Vidyadhar Nagar, Niwaru Road, Kalwar Road &amp; Benar Road, Jaipur.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-dark px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-primary-deep hover:-translate-y-0.5 sm:w-auto"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Explore Full Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary/35 bg-surface px-8 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-secondary sm:w-auto"
              >
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Visit &amp; Directions</span>
              </Link>
            </div>

            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-border bg-surface/90 px-5 py-2.5 text-xs font-medium text-muted-foreground shadow-xs">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Open Daily: 11:00 AM – 11:45 PM
              </span>
              <span className="hidden sm:inline text-border">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Benar Rd, Sarna Doongar, Jaipur
              </span>
            </div>
          </div>

          {/* Mobile / Tablet Collage Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:hidden">
            {[
              {
                src: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041902/ramspecial_gzg6lo.png",
                label: "Shree Ram Special Paneer",
              },
              {
                src: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041987/familyhall_qbpvdj.jpg",
                label: "Family Hall",
              },
              {
                src: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041946/outdoorseating_pqf7op.jpg",
                label: "Outdoor Seating",
              },
              {
                src: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_800/v1754041977/widefront_kn0h6f.jpg",
                label: "Restaurant Front",
                focal: "object-bottom",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border-2 border-white bg-white p-1.5 shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={card.src}
                    alt={card.label}
                    fill
                    sizes="(max-width: 640px) 45vw, 24vw"
                    className={`object-cover ${"focal" in card && card.focal ? card.focal : "object-center"}`}
                  />
                </div>
                <p className="mt-1.5 truncate text-center text-[11px] font-semibold text-foreground">
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Key Pillars Strip */}
      <section className="bg-surface border-b border-border/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Award,
              title: "35+ Years Legacy",
              desc: "Authentic homestyle Indian recipes",
            },
            {
              icon: Leaf,
              title: "100% Pure Veg",
              desc: "Clean, sacred 'Pavitra' kitchen",
            },
            {
              icon: Utensils,
              title: `${menuItems.length} Veg Dishes`,
              desc: "Paneer specials, thalis & fresh rotis",
            },
            {
              icon: Users,
              title: "Family & Outdoor",
              desc: "Spacious dining hall & open-air tables",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-start gap-2.5 rounded-2xl border border-border/70 bg-background p-3.5 sm:flex-row sm:gap-3.5 sm:p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <pillar.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-sm sm:text-base font-bold text-foreground">
                  {pillar.title}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Signature Specialties Showcase (No Prices — Editorial Bento + Mobile Swipe Grid) */}
      <section className="bg-secondary/45 py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary-deep border border-primary/20">
                Chef&apos;s Favorites
              </span>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Our Signature Specialties
              </h2>
              <p className="mt-2.5 text-base text-muted-foreground">
                Hand-crafted with traditional spices, fresh dairy, and time-honored homestyle recipes.
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-primary-deep hover:text-primary transition-colors shrink-0"
            >
              <span>View all {menuItems.length} dishes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Tier 1: Top 2 Flagship Signature Spotlights */}
          <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {heroSignatures.map((dish, idx) => (
              <article
                key={dish.id}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-surface p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl sm:grid-cols-12 sm:p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary sm:col-span-6 sm:aspect-auto sm:min-h-[250px]">
                  <DishImage
                    src={dish.image}
                    alt={`${dish.englishName} (${dish.name})`}
                    priority={idx === 0}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-xs">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                    Pure Veg
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-primary-dark px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {idx === 0 ? "House Signature" : "Royal Platter"}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-4 sm:col-span-6 sm:p-5">
                  <div>
                    <span className="inline-block rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold text-primary-deep">
                      {dish.category}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-foreground leading-snug">
                      {dish.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-primary-dark">
                      {dish.englishName}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/70">
                    <Link
                      href={`/menu?category=${encodeURIComponent(dish.category)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-deep hover:text-primary transition-colors"
                    >
                      <span>Explore {dish.category}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Swipe Cue */}
          <div className="mt-7 mb-2 flex items-center justify-between md:hidden">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-deep">
              More Guest Favorites
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              Swipe dishes &rarr;
            </span>
          </div>

          {/* Tier 2: 4 Supporting Signature Photo Cards (Horizontal Snap on Mobile, 4-Col Grid on Desktop) */}
          <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 no-scrollbar md:mx-0 md:mt-6 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible">
            {classicSignatures.map((dish) => (
              <article
                key={dish.id}
                className="group flex w-[74vw] max-w-[272px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
                  <DishImage
                    src={dish.image}
                    alt={`${dish.englishName} (${dish.name})`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                    Pure Veg
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <span className="inline-block rounded-full bg-primary-dark px-2.5 py-0.5 text-[10px] font-semibold">
                      {dish.category}
                    </span>
                    <h3 className="mt-1 truncate font-serif text-lg font-bold leading-snug">
                      {dish.name}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-3">
                  <p className="text-xs font-bold tracking-wide text-primary-deep">
                    {dish.englishName}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {dish.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/menu"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-dark px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-deep"
            >
              <span>Explore All {menuItems.length} Dishes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Editorial Heritage Split ("Our Story") */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border-4 border-white shadow-lg">
              <Image
                src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041979/front_odlhlu.jpg"
                alt="Front view of Shree Ram Pavitra Bhojanalaya"
                fill
                sizes="(max-width: 1024px) 45vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-3xl border-4 border-white shadow-lg">
              <Image
                src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754042188/normalhall_inrrae.jpg"
                alt="Clean indoor dining hall"
                fill
                sizes="(max-width: 1024px) 45vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
              Our Heritage
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl leading-tight">
              Three Decades of Purity, Warmth &amp; Authentic Taste
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {restaurantInfo.fullDescription[0]}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {restaurantInfo.fullDescription[3]}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-border bg-secondary/50 p-4">
                <p className="font-serif text-2xl font-bold text-primary-dark">35+ Years</p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  Trusted Family Hospitality
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/50 p-4">
                <p className="font-serif text-2xl font-bold text-primary-dark">100% Pure</p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  Fresh Daily Ingredients
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary bg-surface px-7 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-primary hover:text-white"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Native Interactive Menu Preview (No Prices) */}
      <section className="border-y border-border/70 bg-secondary/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
              Freshly Prepared Daily
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Explore Our Menu
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Browse our popular categories below or view all {menuItems.length} pure vegetarian dishes on our interactive menu page.
            </p>
          </div>

          <HomeMenuShowcase />
        </div>
      </section>

      {/* 6. Dining Halls & Visual Gallery */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
                Spaces &amp; Vibe
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Dine With Family &amp; Friends
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark hover:underline"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:overflow-visible">
            {restaurantInfo.galleryImages.map((img) => (
              <Link
                key={img.id}
                href="/gallery"
                className={`group relative w-[78vw] max-w-[320px] shrink-0 snap-start aspect-[4/3] overflow-hidden rounded-3xl border border-border p-1.5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:w-auto sm:max-w-none ${
                  img.isPortraitPoster ? "bg-[#b81d13]" : "bg-surface"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 33vw"
                    className={`${
                      img.isPortraitPoster
                        ? "object-contain bg-[#b81d13] p-1.5 transition-transform duration-500 group-hover:scale-105"
                        : `object-cover ${img.focalClass ?? "object-center"} transition-transform duration-500 group-hover:scale-105`
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <span className="inline-block rounded-full bg-primary-dark px-2.5 py-0.5 text-[11px] font-semibold">
                      {img.tag}
                    </span>
                    <p className="mt-1 font-serif text-base font-bold leading-snug">
                      {img.title}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Guest Love & Google Review CTA */}
      <section className="border-y border-border/70 bg-secondary/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
              Atithi Devo Bhava
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Loved by Families &amp; Travelers
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {restaurantInfo.testimonials.map((t) => (
              <blockquote
                key={t.highlight}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 shadow-xs"
              >
                <div>
                  <div role="img" className="mb-3 flex gap-1 text-primary" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-border pt-3 flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground">{t.author}</span>
                  <span className="rounded-full bg-secondary px-2.5 py-1 font-semibold text-primary-deep">
                    {t.highlight}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={restaurantInfo.contact.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/35 bg-surface px-7 py-3 text-sm font-semibold text-primary-deep shadow-xs transition-colors hover:bg-primary hover:text-white"
            >
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Dined With Us? Leave a Google Review</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7.5 Pre-Order & Bulk Orders (20+ Guests — Dal Baati Churma, Puri Sabji & Events) */}
      <section id="bulk-orders" className="border-b border-border/70 bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary-deep">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Advance Order Only • 20+ Guests
              </span>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Bulk &amp; Pre-Order Specials for Events
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                Planning a puja, birthday, family gathering, office lunch, or bhandara for 20 or more people? We prepare fresh, pure vegetarian bulk orders on advance booking — including <strong className="text-foreground">Dal Baati Churma</strong>, <strong className="text-foreground">Puri Sabji</strong>, and custom thali meals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${restaurantInfo.contact.phone}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-deep"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call for Bulk Order</span>
              </a>
              <a
                href={`https://wa.me/${restaurantInfo.contact.phoneRaw}?text=${encodeURIComponent(
                  "Namaste! I want to inquire about a bulk pre-order (20+ guests) for Dal Baati Churma / Puri Sabji."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/35 bg-surface px-6 py-3 text-sm font-semibold text-primary-deep shadow-xs transition-colors hover:bg-primary-dark hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {preOrderItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md sm:flex-row"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-secondary sm:w-56 sm:aspect-auto">
                  <DishImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-primary-dark px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                    {item.minGuests}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center px-4 pb-4 pt-4 sm:py-4 sm:px-5">
                  <span className="mb-2 inline-block w-fit rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary-deep">
                    {item.badge}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-foreground leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-wide text-primary-dark">
                    {item.englishName}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Jaipur Areas Served & Local FAQ (Hyperlocal SEO + Rich Results) */}
      <section id="faq" className="border-b border-border/70 bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="mx-auto max-w-2xl text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
                Serving West &amp; North-West Jaipur
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Pure Veg Family Dining Across Jhotwara, Vidyadhar Nagar &amp; Benar Rd
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted-foreground">
                Whether you&apos;re looking for a clean family restaurant, hygienic pure veg dhaba, fresh Paneer Sabji, Rajasthani Thali, or 20+ pre-order Dal Baati Churma &amp; Puri Sabji in Jaipur, guests visit us daily from:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {jaipurServiceAreas.map((area) => (
                <div
                  key={area.name}
                  className="rounded-2xl border border-border bg-surface p-4 shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-base font-bold text-foreground">
                        {area.name}
                      </h3>
                      <p className="text-xs font-semibold text-primary-deep">
                        {area.hindi}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {area.note}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {localFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-xs"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-base font-bold text-foreground sm:text-lg">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-primary-dark transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Location, Quick Inquiry & Google Map */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">
                  Visit Us Today
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                  Plan Your Meal at Shree Ram Pavitra Bhojanalaya
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Conveniently located on Benar Road, Sarna Doongar, Jaipur. Drop in with family or send a quick WhatsApp inquiry.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={`tel:${restaurantInfo.contact.phone}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-primary/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Call Directly</p>
                    <p className="text-sm font-bold text-foreground">{restaurantInfo.contact.phone}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${restaurantInfo.contact.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-emerald-400"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">WhatsApp</p>
                    <p className="text-sm font-bold text-foreground">Instant Chat</p>
                  </div>
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-surface p-6 shadow-xs">
                <h3 className="mb-4 font-serif text-xl font-bold text-foreground">
                  Quick Table / Inquiry Message
                </h3>
                <ContactForm />
              </div>
            </div>

            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-sm">
                <div className="aspect-[4/3] w-full">
                  <iframe
                    src={restaurantInfo.contact.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Shree Ram Pavitra Bhojanalaya Google Map"
                  />
                </div>
                <div className="flex flex-col gap-3 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">
                      {restaurantInfo.contact.address}
                    </p>
                  </div>
                  <a
                    href={restaurantInfo.contact.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-secondary px-4 py-2 text-xs font-bold text-primary-deep hover:bg-primary hover:text-white transition-colors"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
