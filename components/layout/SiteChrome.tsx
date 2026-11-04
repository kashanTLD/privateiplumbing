"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <SmoothScroll />
      <PageTransition />
      <div
        aria-hidden
        className="grain-overlay pointer-events-none fixed inset-0 z-50 opacity-[0.05]"
      />
      <Header />
      <main
        data-barba="container"
        data-barba-namespace="site"
        className="flex-1"
      >
        {children}
      </main>
      <Footer />
    </>
  );
}
