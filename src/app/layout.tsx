import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { restaurantInfo, SITE_URL } from "@/data/restaurant";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#EF5A24",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${restaurantInfo.englishName} (${restaurantInfo.name}) | Pure Veg Restaurant, Jaipur`,
    template: `%s | ${restaurantInfo.englishName}`,
  },
  description:
    "Authentic Pure Vegetarian Indian & Rajasthani restaurant on Benar Rd, Sarna Doongar, Jaipur. Serving Dal Baati, Rajasthani Thali, Paneer Specials & fresh tawa/tandoori breads for 35+ years.",
  keywords: [
    "Shree Ram Pavitra Bhojanalaya",
    "श्री राम पवित्र भोजनालय",
    "Pure Veg Restaurant Benar Road Jaipur",
    "Sarna Doongar Vegetarian Restaurant",
    "Rajasthani Thali Jaipur",
    "Best Pavitra Bhojanalaya Jaipur",
    "Sharma Special Paneer",
    "Family Restaurant Benar Rd",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: restaurantInfo.englishName,
    title: `${restaurantInfo.englishName} | Pure Veg Dining Since 35+ Years`,
    description:
      "Pure vegetarian Indian & Rajasthani cuisine served fresh daily from 11:00 AM to 11:40 PM on Benar Rd, Sarna Doongar, Jaipur.",
    images: [
      {
        url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg",
        width: 1200,
        height: 900,
        alt: `${restaurantInfo.englishName} Exterior`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${restaurantInfo.englishName} | Pure Vegetarian Restaurant`,
    description:
      "Authentic Pure Veg Indian & Rajasthani cuisine on Benar Rd, Sarna Doongar, Jaipur.",
    images: [
      "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurantInfo.englishName,
  alternateName: restaurantInfo.name,
  description: restaurantInfo.shortDescription,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  image: [
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg",
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041902/ramspecial_gzg6lo.png",
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041987/familyhall_qbpvdj.jpg",
  ],
  telephone: restaurantInfo.contact.phone,
  email: restaurantInfo.contact.email,
  servesCuisine: ["Indian", "Rajasthani", "North Indian", "Pure Vegetarian"],
  acceptsReservations: true,
  hasMenu: `${SITE_URL}/menu`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Benar Rd, Sarna Doongar",
    addressLocality: "Jaipur",
    addressRegion: "RJ",
    postalCode: "302012",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 27.010183,
    longitude: 75.716601,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "23:40",
    },
  ],
  sameAs: [restaurantInfo.contact.googleReviewUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-primary selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
