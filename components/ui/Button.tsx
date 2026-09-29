import type { ReactNode } from "react";
import Link from "next/link";

const variants = {
  solid: "bg-gold text-ink hover:bg-gold-highlight",
  outline: "border border-gold/80 text-gold hover:bg-gold/10",
} as const;

const base =
  "inline-flex items-center justify-center px-5 py-3 text-sm font-medium tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export function Button({
  href,
  variant = "solid",
  children,
  className = "",
}: {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
  className?: string;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const external =
    href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
