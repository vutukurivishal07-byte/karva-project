import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { business } from "@/data/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

// Use env var for preview deployments; production defaults to karva.in
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://karva.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Karva — The Charcoal Fusion | Charcoal Grill & Kebabs, Kondapur, Hyderabad",
    template: "%s | Karva — The Charcoal Fusion",
  },
  description:
    "Karva The Charcoal Fusion — where the smoke hits different. Live-charcoal-fired kebabs, grills & street-food classics in Kondapur, Hyderabad. Open daily from 5 PM. Rated 4.8★ on Google.",
  keywords: [
    "Karva",
    "Charcoal Fusion",
    "charcoal grill Hyderabad",
    "kebabs Kondapur",
    "tikka Madhapur",
    "biryani Hyderabad",
    "charcoal restaurant Hyderabad",
    "street food Kondapur",
  ],
  authors: [{ name: "Karva The Charcoal Fusion" }],
  creator: "Karva The Charcoal Fusion",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Karva — The Charcoal Fusion",
    title: "Karva — The Charcoal Fusion | Charcoal Grill & Kebabs, Hyderabad",
    description:
      "Where the smoke hits different. Live-charcoal-fired kebabs & grills in Kondapur, Hyderabad. Open daily 5 PM. 4.8★ on Google.",
    images: [{ url: business.ogImage, width: 1200, height: 630, alt: "Karva — The Charcoal Fusion — charcoal grill & kebabs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karva — The Charcoal Fusion | Charcoal Grill & Kebabs, Hyderabad",
    description:
      "Where the smoke hits different. Live-charcoal-fired kebabs & grills in Kondapur, Hyderabad. Open daily 5 PM.",
    images: [{ url: business.ogImage, width: 1200, height: 630, alt: "Karva — The Charcoal Fusion" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#0d0a08",
  width: "device-width",
  initialScale: 1,
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Karva — The Charcoal Fusion",
  alternateName: "Karva",
  description:
    "Live-charcoal-fired grill & kebabs in Kondapur, Hyderabad. Where the smoke hits different.",
  image: business.stallPhoto,
  url: siteUrl,
  telephone: `tel:${business.phoneHref}`,
  priceRange: business.priceRange,
  servesCuisine: business.cuisine,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: "IN",
  },
  hasMap: business.mapsShare,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.4615,
    longitude: 78.3661,
  },
  sameAs: [business.instagram],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    bestRating: 5,
    ratingCount: business.reviewCount,
  },
  openingHoursSpecification: business.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day,
    opens: "17:00",
    closes: h.close === "1 AM" ? "01:00" : "00:00",
  })),
  menu: `${siteUrl}/#menu`,
  acceptsReservations: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        {children}
      </body>
    </html>
  );
}