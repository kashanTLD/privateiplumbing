import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase">{children}</p>
  );
}
