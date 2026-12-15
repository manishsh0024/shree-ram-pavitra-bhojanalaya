import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle, Star, ExternalLink } from "lucide-react";
import { restaurantInfo, SITE_URL } from "@/data/restaurant";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact, Location & Directions | Benar Rd, Jhotwara & Vidyadhar Nagar Jaipur",
  description:
    "Visit or contact Shree Ram Pavitra Bhojanalaya (Pure Veg Restaurant & Family Dhaba) at Benar Rd, Sarna Doongar, near Jhotwara, Vidyadhar Nagar, Niwaru Rd & Kalwar Rd, Jaipur. Call +91 9358752231.",
  alternates: {
    canonical: "/contact",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
  ],
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${restaurantInfo.contact.phoneRaw}`;

  return (
    <div className="golden-hour-glow py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-deep">
            Get in Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Contact &amp; Visit Us
          </h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Reach out for family hall inquiries, takeaway orders, directions, or feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Contact Details + Venue Visual Column */}
          <div className="space-y-5 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xs">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src="https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg"
                  alt="Shree Ram Pavitra Bhojanalaya on Benar Road, Jaipur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="inline-block rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold">
                      Easy Highway Access &amp; Parking
                    </span>
                    <p className="mt-1 font-serif text-base font-bold">
                      Benar Road, Sarna Doongar, Jaipur
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">Phone &amp; Reservations</h2>
                  <a
                    href={`tel:${restaurantInfo.contact.phone}`}
                    className="mt-1 block text-base font-semibold text-primary hover:underline"
                  >
                    {restaurantInfo.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">WhatsApp</h2>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-medium text-muted-foreground hover:text-primary"
                  >
                    Chat on WhatsApp ({restaurantInfo.contact.whatsapp})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">Email</h2>
                  <a
                    href={`mailto:${restaurantInfo.contact.email}`}
                    className="mt-1 block text-sm text-muted-foreground hover:text-primary break-all"
                  >
                    {restaurantInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">Address</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {restaurantInfo.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground">Opening Hours</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {restaurantInfo.contact.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${restaurantInfo.contact.phone}`}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={restaurantInfo.contact.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/35 bg-surface px-4 text-sm font-semibold text-primary-deep hover:bg-secondary transition-colors"
              >
                <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                Google Review
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div
            id="inquiry"
            className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs lg:col-span-3"
          >
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
              Send a Quick Message
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Fill in your details below to send your inquiry straight to our WhatsApp desk.
            </p>
            <ContactForm />
          </div>
        </div>

        {/* Full Width Map */}
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs">
          <div className="aspect-[16/10] sm:aspect-[16/9] max-h-[440px] w-full">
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
          <div className="flex flex-col gap-3 border-t border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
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
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-secondary px-5 py-2 text-xs font-bold text-primary-deep hover:bg-primary hover:text-white transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
