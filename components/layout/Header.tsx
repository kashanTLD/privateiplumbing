"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HeaderLogo } from "@/components/brand/HeaderLogo";
import { NavMenu } from "./NavMenu";

/**
 * Top dossier frame uses `inset-5` (1.25rem). Logo stays fully below that line
 * and flush with the left frame edge — same origin as “Residential plumbing”.
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-70 overflow-visible transition-background-color duration-300 ${
        solid ? "bg-ink/85" : "bg-transparent"
      }`}
    >
      <div className="relative flex h-20 w-full items-end justify-between gap-4 px-5 pb-1 sm:px-8 lg:px-12">
        {isHome ? null : <HeaderLogo variant="header" />}
        <div className="pointer-events-auto mb-1 ml-auto flex shrink-0 items-center">
          <NavMenu />
        </div>
      </div>
    </header>
  );
}
