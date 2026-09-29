import Link from "next/link";
import { Mark } from "@/components/graphics/Mark";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function Wordmark() {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 text-paper ${focus}`}>
      <Mark className="h-9 w-7 text-gold" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl leading-none font-extrabold tracking-wide uppercase">
          Private I
        </span>
        <span className="mt-1 font-mono text-[0.68rem] tracking-[0.24em] text-gold uppercase">
          Plumbing
        </span>
      </span>
    </Link>
  );
}
