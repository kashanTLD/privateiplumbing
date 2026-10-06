import Link from "next/link";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import type { Service, ServiceArea } from "@/lib/types";
import { getServiceAreaHref } from "@/lib/serviceRoutes";

export function ServiceAreaGrid({
  service,
  areas,
}: {
  service: Pick<Service, "slug" | "name">;
  areas: ServiceArea[];
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {areas.map((area) => (
        <li key={area.slug}>
          <Link
            href={getServiceAreaHref(service, area)}
            className="flex min-h-12 items-center gap-2 bg-panel px-3 py-3 font-mono text-[0.68rem] leading-snug tracking-[0.12em] text-paper uppercase transition-colors hover:bg-gold/10 hover:text-gold sm:text-[0.72rem] sm:tracking-[0.16em]"
          >
            <EvidenceMarker className="size-3.5 shrink-0 text-gold" />
            <span>
              {area.name}
              <span className="text-muted"> WA</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
