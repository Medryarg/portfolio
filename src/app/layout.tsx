import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { personal } from "@/data/personal";
import { Loader } from "@/components/Loader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Cursor } from "@/components/Cursor";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description =
  "Creative designer with 6+ years of experience across UI/UX, graphic design, digital media, and architecture. Based in Malinau, North Kalimantan, Indonesia.";

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: { default: `${personal.name} — ${personal.title}`, template: `%s | ${personal.name}` },
  description,
  keywords: ["UI/UX Design", "Graphic Design", "Branding", "Photography", "Videography", "Architecture", "Portfolio", "Indonesia"],
  authors: [{ name: personal.name }],
  openGraph: {
    type: "website",
    siteName: personal.name,
    title: `${personal.name} — ${personal.title}`,
    description,
    locale: "en_US"
  },
  twitter: { card: "summary_large_image", title: `${personal.name} — ${personal.title}`, description },
  alternates: { canonical: "/" }
};

export const viewport: Viewport = { themeColor: "#0B1220", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  url: personal.siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Malinau", addressRegion: "North Kalimantan", addressCountry: "ID" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript><style>{".loader{display:none!important}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-electric focus:px-4 focus:py-2 focus:text-navy">
          Skip to content
        </a>
        <Loader />
        <ScrollProgress />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
