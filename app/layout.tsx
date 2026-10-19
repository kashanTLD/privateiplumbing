import type { Metadata, Viewport } from "next";
import { Alumni_Sans, IBM_Plex_Mono, Instrument_Serif, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import {
  absoluteUrl,
  getSiteUrl,
  localBusinessJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const alumniSans = Alumni_Sans({
  variable: "--font-alumni-sans",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${site.name} · ${site.slogan}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: absoluteUrl() }],
  creator: site.name,
  publisher: site.name,
  category: "Plumbing",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png" }],
    shortcut: [{ url: "/images/favicon.png", type: "image/png" }],
    apple: [{ url: "/images/favicon.png", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: site.locale,
    url: absoluteUrl("/"),
    siteName: site.name,
    title: `${site.name} · ${site.slogan}`,
    description: site.description,
    images: [
      {
        url: site.logo,
        alt: `${site.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.slogan}`,
    description: site.description,
    images: [site.logo],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "iUoem80N28H3flAJGuDkdcx_h-7bua6uBEgPlOOrhks",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: site.themeColor },
    { media: "(prefers-color-scheme: light)", color: site.themeColor },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${outfit.variable} ${ibmPlexMono.variable} ${alumniSans.variable} h-full antialiased`}
    >
      <body
        data-barba="wrapper"
        suppressHydrationWarning
        className="flex min-h-full flex-col font-sans"
      >
        <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />
        <SmoothScroll />
        <PageTransition />
        <div aria-hidden className="grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.05]" />
        <Header />
        <main data-barba="container" data-barba-namespace="site" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
