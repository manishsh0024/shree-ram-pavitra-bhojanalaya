import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import {
  jaipurServiceAreas,
  restaurantInfo,
  SITE_URL,
} from "@/data/restaurant";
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
    default: `${restaurantInfo.englishName} | Pure Veg Restaurant, Jaipur`,
    template: `%s | ${restaurantInfo.englishName}`,
  },
  description:
    "100% Pure Veg Restaurant & Dhaba near Jhotwara & Vidyadhar Nagar, Jaipur. Daily Paneer, Roti & Thali + 20+ Pre-Order Dal Baati Churma & Puri Sabji.",
  keywords: [
    "Shree Ram Pavitra Bhojanalaya",
    "श्री राम पवित्र भोजनालय",
    "Pure Veg Restaurant Jhotwara Jaipur",
    "Veg Restaurant Vidyadhar Nagar Jaipur",
    "Veg Restaurant Vidhyadhar Nagar Jaipur",
    "Pure Veg Dhaba Benar Road Jaipur",
    "Best Dabha Near Me Jaipur",
    "Pavitra Bhojanalaya Near Me",
    "Family Restaurant Jhotwara Benar Road",
    "Sarna Doongar Vegetarian Restaurant",
    "Niwaru Road Pure Veg Restaurant",
    "Kalwar Road Family Dhaba",
    "Rajasthani Thali Jaipur",
    "Dal Baati Churma Pre-Order Jaipur",
    "Puri Sabji Bulk Order Jaipur",
    "Pure Veg Bulk Orders 20+ Guests Jaipur",
    "Shahi Paneer Kadai Paneer Jaipur",
    "Shree Ram Special Paneer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: restaurantInfo.englishName,
    title: `${restaurantInfo.englishName} | Pure Veg Restaurant, Jaipur`,
    description:
      "Serving Jhotwara, Vidyadhar Nagar, Benar Road & Jaipur for 35+ years with 91 pure vegetarian dishes — Paneer Specials, Seasonal Sabji, Dal Makhani, Tandoori Roti & Rajasthani Thali.",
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
    title: `${restaurantInfo.englishName} | Pure Veg Restaurant & Dhaba, Jaipur`,
    description:
      "91 Pure Veg dishes near Jhotwara, Vidyadhar Nagar & Benar Rd, Jaipur — Paneer, Dal, Sabji, Roti & Thali.",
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
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  additionalType: "https://schema.org/LocalBusiness",
  name: restaurantInfo.englishName,
  alternateName: [
    restaurantInfo.name,
    "Shree Ram Pavitra Bhojnalaya",
    "Shri Ram Pavitra Bhojnalaya",
    "Shri Ram Pavitra Bhojnalaya Jaipur",
    "Shree Ram Dhaba Benar Road",
    "Sharma Dhaba Benar Road Jaipur",
  ],
  description:
    "35+ year trusted 100% Pure Vegetarian Restaurant, Pavitra Bhojanalaya & Family Dhaba on Benar Rd, Sarna Doongar, Jaipur serving Jhotwara, Vidyadhar Nagar, Niwaru Road, Kalwar Road, Murlipura, and Harmada.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  image: [
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg",
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041902/ramspecial_gzg6lo.png",
    "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041987/familyhall_qbpvdj.jpg",
  ],
  telephone: restaurantInfo.contact.phone,
  email: restaurantInfo.contact.email,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
  servesCuisine: [
    "Indian",
    "Rajasthani",
    "North Indian",
    "Pure Vegetarian",
    "Vegetarian Dhaba",
  ],
  acceptsReservations: true,
  hasMap: restaurantInfo.contact.googleMapsLink,
  hasMenu: `${SITE_URL}/menu`,
  areaServed: [
    ...jaipurServiceAreas.map((area) => ({
      "@type": "Place",
      name: area.name,
    })),
    { "@type": "City", name: "Jaipur" },
  ],
  knowsAbout: [
    "Pure Vegetarian Restaurant Jhotwara Jaipur",
    "Family Dhaba Vidyadhar Nagar Jaipur",
    "Rajasthani Thali and Pre-Order Dal Baati Churma (20+ Guests)",
    "Bulk Event Orders and Puri Sabji Catering Jaipur",
    "Paneer Special Sabji and Seasonal Indian Sabji",
  ],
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
      closes: "23:45",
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
