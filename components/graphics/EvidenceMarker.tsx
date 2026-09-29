import type { SVGProps } from "react";

export function EvidenceMarker({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className} fill="none" {...props}>
      <circle cx="8" cy="6" r="3.25" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="6" r="0.85" fill="currentColor" />
      <path d="M8 9.25V14" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
