import type { Metadata, Viewport } from "next";
import { Allison, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { company, services } from "@/content/site";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Effects from "@/components/Effects";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });
const allison = Allison({ subsets: ["latin"], weight: "400", variable: "--font-allison", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description =
  "A&N Establishments — Aesthetic Nirvana. Chennai construction company delivering apartments, individual houses, villas and commercial buildings, with thoughtful planning, quality construction and complete project execution.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "A&N Establishments — Aesthetic Nirvana | Construction in Chennai",
    template: "%s | A&N Establishments",
  },
  description,
  keywords: [
    "construction company Chennai",
    "apartment construction",
    "individual house construction",
    "villa construction",
    "commercial building construction",
    "Velachery builders",
    "A&N Establishments",
    "Aesthetic Nirvana",
  ],
  applicationName: company.name,
  authors: [{ name: company.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    title: "A&N Establishments — Aesthetic Nirvana",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "A&N Establishments — Aesthetic Nirvana", description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0f0f0f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: company.name,
  alternateName: company.brand,
  url: siteUrl,
  email: company.email,
  telephone: company.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  founder: company.directors.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role })),
  areaServed: "Chennai",
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${s.title} construction` } })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${jost.variable} ${allison.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ivory focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        {children}
        <Effects />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
