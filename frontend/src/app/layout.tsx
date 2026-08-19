import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";
import { FloatingSocial } from "@/components/FloatingSocial";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const defaultTitle = "Kabul Cargo | International Freight & Logistics Solutions";
const defaultDescription =
  "Kabul Cargo is a freight forwarding, courier, and delivery service company specialized in international cargo shipping with 15+ years of experience. Customized logistics solutions for customers in Afghanistan and worldwide.";
const defaultKeywords = [
  "freight forwarding",
  "logistics",
  "Afghanistan",
  "international shipping",
  "supply chain",
  "cargo",
  "customs clearance",
  "FIATA",
  "World Trade Center",
  "freight quote",
];

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kabul Cargo",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/logo.svg`,
  description: defaultDescription,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "Dari", "Pashto"],
    areaServed: ["AF", "PK", "IR", "UZ", "TM", "TJ", "DE", "AE", "SA"],
  },
  areaServed: [
    { "@type": "Country", name: "Afghanistan" },
    { "@type": "Place", name: "Central Asia" },
    { "@type": "Place", name: "Middle East" },
    { "@type": "Place", name: "Europe" },
  ],
  sameAs: [SITE_URL],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "Kabul Cargo",
  image: `${SITE_URL}/images/logo/logo.svg`,
  url: SITE_URL,
  description: defaultDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kabul",
    addressCountry: "AF",
    addressRegion: "Kabul",
  },
  areaServed: { "@type": "Country", name: "Afghanistan" },
  priceRange: "$$",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Kabul Cargo",
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  authors: [{ name: "Kabul Cargo", url: SITE_URL }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Kabul Cargo",
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
    images: [
      {
        url: "/images/logo/logo.svg",
        width: 512,
        height: 512,
        alt: "Kabul Cargo Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/logo/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const locale = headersList.get("x-next-intl-locale") ?? "en";
  const dir = locale === "fa" || locale === "ps" ? "rtl" : "ltr";
  const lang = locale === "en" ? "en" : locale === "fa" ? "fa" : "ps";

  return (
    <html lang={lang} dir={dir} className={`${inter.variable} ${vazirmatn.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
        <FloatingSocial />
      </body>
    </html>
  );
}
