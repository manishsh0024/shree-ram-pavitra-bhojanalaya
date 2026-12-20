import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Star, MessageCircle } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function Footer() {
  const whatsappUrl = `https://wa.me/${restaurantInfo.contact.phoneRaw}`;

  return (
    <footer className="border-t border-border bg-secondary/50 text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-primary/25 bg-surface p-1 shadow-sm">
                <Image
                  src="/images/logo.webp"
                  alt={`${restaurantInfo.englishName} Logo`}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-foreground">
                  {restaurantInfo.name}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-deep">
                  Pure Vegetarian Dining
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Serving authentic Indian &amp; Rajasthani vegetarian meals with purity, warmth, and traditional recipes for over 35 years.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={restaurantInfo.contact.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-surface px-4 py-2 text-xs font-semibold text-primary-deep transition-colors hover:bg-secondary"
              >
                <Star className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden="true" />
                Google Review
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-muted-foreground transition-colors hover:text-primary">
                  Full Menu (91 Dishes)
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground transition-colors hover:text-primary">
                  Our 35+ Year Heritage
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground transition-colors hover:text-primary">
                  Dining Halls &amp; Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground transition-colors hover:text-primary">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={restaurantInfo.contact.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {restaurantInfo.contact.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`tel:${restaurantInfo.contact.phone}`}
                  className="font-medium text-foreground hover:text-primary transition-colors"
                >
                  {restaurantInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`mailto:${restaurantInfo.contact.email}`}
                  className="hover:text-primary transition-colors break-all"
                >
                  {restaurantInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
              Opening Hours
            </h3>
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Open All 7 Days</p>
                  <p className="mt-1 text-sm text-primary-deep font-medium">
                    11:00 AM – 11:45 PM
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Lunch, Family Dinner &amp; Highway Dining Welcome
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {restaurantInfo.englishName} ({restaurantInfo.name}). All rights reserved.
          </p>
          <p className="font-medium text-primary-deep">
            100% Pure Vegetarian • Atithi Devo Bhava
          </p>
        </div>
      </div>
    </footer>
  );
}
