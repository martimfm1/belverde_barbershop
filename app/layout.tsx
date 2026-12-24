import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://cortesbelverde.pt";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Cortes Belverde — Barbearia de Bairro desde 2005", template: "%s | Cortes Belverde" },
  description: "O corte certo. A barba afiada. Barbearia do Gustavo na Amora, desde 2005. Marca o teu horário por WhatsApp.",
  applicationName: "Cortes Belverde",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_PT", url: siteUrl, siteName: "Cortes Belverde", title: "Cortes Belverde — O corte certo. A barba afiada.", description: "Barbearia de bairro na Amora, desde 2005." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#2B2E32", width: "device-width", initialScale: 1 };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Cortes Belverde",
  description: "Barbearia de bairro na Amora, desde 2005.",
  telephone: "+351937069424",
  foundingDate: "2005",
  address: { "@type": "PostalAddress", streetAddress: "Praceta Gladíolos 6", postalCode: "2845-486", addressLocality: "Amora", addressCountry: "PT" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "09:00", closes: "19:00" }],
  priceRange: "€€",
  sameAs: ["https://www.instagram.com/cortesbelverde/"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}
