"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { NavMenu } from "./NavMenu";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-70 transition-background-color duration-300 ${
        solid ? "bg-ink/85" : "bg-transparent"
      }`}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className={`relative z-70 inline-flex items-center ${focus}`}>
          <Image
            src="/images/logo.webp"
            alt="Private I Plumbing"
            width={1080}
            height={1080}
            priority
            sizes="56px"
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
        </Link>
        <NavMenu />
      </Container>
    </header>
  );
}
