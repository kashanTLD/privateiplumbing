import { areas } from "@/content/areas";
import { services } from "@/content/services";
import type { ServiceAreaPageContent } from "@/lib/types";
import { waterHeatersPages } from "./water-heaters";
import { hiddenLeaksPages } from "./hidden-leaks";
import { waterServicePages } from "./water-service";
import { waterPressurePages } from "./water-pressure";
import { repipingPages } from "./repiping";
import { valvesPages } from "./valves";
import { drainsPages } from "./drains";
import { tanklessSystemsPages } from "./tankless-systems";
import { gasPipingPages } from "./gas-piping";
import { codeCorrectionsPages } from "./code-corrections";
import { unusualProblemsPages } from "./unusual-problems";
import type { ServiceAreaPageKey } from "./types";

export type { ServiceAreaPageKey } from "./types";

export const serviceAreaPageUi = {
  evidenceEyebrow: "The evidence",
  investigationEyebrow: "The investigation",
  solutionEyebrow: "The solution",
} as const;

/**
 * Merged page copy for every `/services/{service}/{area}` route.
 * Edit a single page at `content/service-area-pages/{service}/{area}.ts`.
 */
export const serviceAreaPages = {
  ...waterHeatersPages,
  ...hiddenLeaksPages,
  ...waterServicePages,
  ...waterPressurePages,
  ...repipingPages,
  ...valvesPages,
  ...drainsPages,
  ...tanklessSystemsPages,
  ...gasPipingPages,
  ...codeCorrectionsPages,
  ...unusualProblemsPages,
} as Record<ServiceAreaPageKey, ServiceAreaPageContent>;

export function getServiceAreaPageKey(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageKey {
  return `${serviceSlug}/${areaSlug}`;
}

export function getServiceAreaPageContent(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageContent | undefined {
  return serviceAreaPages[getServiceAreaPageKey(serviceSlug, areaSlug)];
}

function assertServiceAreaPageCoverage(): void {
  const expected = services.flatMap((service) =>
    areas.list.map((area) => getServiceAreaPageKey(service.slug, area.slug)),
  );
  const missing = expected.filter((key) => !(key in serviceAreaPages));
  const unexpected = Object.keys(serviceAreaPages).filter(
    (key) => !expected.includes(key as ServiceAreaPageKey),
  );
  if (missing.length > 0 || unexpected.length > 0) {
    const parts: string[] = [];
    if (missing.length > 0) {
      parts.push(`Missing service-area page content for: ${missing.join(", ")}`);
    }
    if (unexpected.length > 0) {
      parts.push(`Unexpected service-area page keys: ${unexpected.join(", ")}`);
    }
    throw new Error(parts.join(" "));
  }
}

assertServiceAreaPageCoverage();
