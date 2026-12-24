import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DM_Sans, Manrope } from "next/font/google";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Manrope({ subsets: ["latin"], variable: "--font-display" });

// Set NEXT_PUBLIC_SITE_URL to the final public origin when the client confirms
// the domain (for example: https://www.example.pt). Until then the demo stays
// out of search indexes and no temporary canonical URL is published.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

// Use the Vercel deployment origin for social image URLs on previews,
// without treating that temporary URL as the canonical production domain.
const metadataBase = siteUrl
  ?? (process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : undefined);

const siteName = "Cortes Belverde";
const pageTitle = "Cortes Belverde — Barbearia na Amora";
const pageDescription =
  "Barbearia Cortes Belverde na Amora. Consulta os serviços e preços de cortes de cabelo e barba e marca o teu horário pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: pageTitle,
    template: "%s | Cortes Belverde",
  },
  description: pageDescription,
  applicationName: siteName,
  category: "beauty",
  keywords: [
    "barbearia na Amora",
    "barbeiro na Amora",
    "cortes de cabelo na Amora",
    "corte masculino",
    "barba",
    "Cortes Belverde",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName,
    title: pageTitle,
    description: pageDescription,
    url: metadataBase?.toString(),
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Cortes Belverde — Barbearia na Amora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: Boolean(siteUrl),
    follow: true,
    googleBot: {
      index: Boolean(siteUrl),
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#25292d",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: siteName,
  description:
    "Barbearia na Amora com serviços de corte de cabelo e cuidados de barba.",
  ...(siteUrl
    ? {
        url: siteUrl.toString(),
        image: new URL("/opengraph-image", siteUrl).toString(),
        logo: new URL("/icon.svg", siteUrl).toString(),
      }
    : {}),
  telephone: "+351 937 069 424",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Praceta Gladíolos, 6",
    postalCode: "2845-486",
    addressLocality: "Amora",
    addressCountry: "PT",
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
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Praceta+Glad%C3%ADolos+6%2C+2845-486+Amora",
  sameAs: ["https://www.instagram.com/cortesbelverde/"],
  makesOffer: [
    {
      "@type": "Offer",
      price: "14",
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: "Tesoura + Máquina" },
    },
    {
      "@type": "Offer",
      price: "16",
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: "Degradé" },
    },
    {
      "@type": "Offer",
      price: "10",
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: "Barboterapia" },
    },
    {
      "@type": "Offer",
      price: "10",
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: "Pintura / Pigmentação" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-PT"
      className={`${bodyFont.variable} ${displayFont.variable}`}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
