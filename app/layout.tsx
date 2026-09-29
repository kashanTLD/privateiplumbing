import type { Metadata } from "next";
import { Alumni_Sans, IBM_Plex_Mono, Instrument_Serif, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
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
  title: {
    default: "Private I Plumbing",
    template: "%s · Private I Plumbing",
  },
  description:
    "Private I Plumbing investigates and repairs residential plumbing. Every Leak Tells a Story.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${outfit.variable} ${ibmPlexMono.variable} ${alumniSans.variable} h-full antialiased`}
    >
      <body data-barba="wrapper" className="flex min-h-full flex-col font-sans">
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
