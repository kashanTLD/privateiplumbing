"use client";

import { JurisdictionMap } from "@/components/sections/JurisdictionMap";
import type { ServiceArea } from "@/lib/types";

/** Service-area page map — same visual treatment as the home Jurisdiction map. */
export function ServiceAreaFocusMap({ area }: { area: ServiceArea }) {
  return <JurisdictionMap focusArea={area} />;
}
