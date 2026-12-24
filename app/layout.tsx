import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DM_Sans, Manrope } from "next/font/google";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Manrope({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: { default: "Cortes Belverde — Barbearia na Amora", template: "%s | Cortes Belverde" },
  description: "Barbearia Cortes Belverde na Amora. Consulta os serviços e preços e marca por WhatsApp.",
  applicationName: "Cortes Belverde",
  openGraph: { type: "website", locale: "pt_PT", siteName: "Cortes Belverde", title: "Cortes Belverde — Barbearia na Amora", description: "Cortes de cabelo e barba na Amora." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#2B2E32", width: "device-width", initialScale: 1 };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Cortes Belverde",
  description: "Cortes de cabelo e barba na Amora.",
  telephone: "+351937069424",
  address: { "@type": "PostalAddress", streetAddress: "Praceta Gladíolos 6", postalCode: "2845-486", addressLocality: "Amora", addressCountry: "PT" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "09:00", closes: "19:00" }],
  priceRange: "€€",
  sameAs: ["https://www.instagram.com/cortesbelverde/"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body className={`${bodyFont.variable} ${displayFont.variable}`}>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}
