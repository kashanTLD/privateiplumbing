import { site } from "@/content/site";

export function Slogan({ className = "" }: { className?: string }) {
  return <p className={`font-serif text-gold italic ${className}`}>{site.slogan}</p>;
}
