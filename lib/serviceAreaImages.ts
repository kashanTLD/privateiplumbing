/** All service imagery available under /public/images/services. */
export const SERVICE_IMAGES = [
  "/images/services/50-gallon-water-heater-leak-repair-or-replacement.jpg",
  "/images/services/angle-stop-replacement.jpg",
  "/images/services/backflow-dcva-installation-replacement.jpg",
  "/images/services/bathroom-plumbing.jpg",
  "/images/services/bathroom-remodel-plumbing.jpg",
  "/images/services/bidet-installation.jpg",
  "/images/services/boiler-related-plumbing.jpg",
  "/images/services/code-corrections.jpg",
  "/images/services/cooktop-range-gas-connections.jpg",
  "/images/services/copper-pipe-repair-replacement.jpg",
  "/images/services/dishwasher-installation-plumbing.jpg",
  "/images/services/drain-cleaning.jpg",
  "/images/services/drain-repair-replacement.jpg",
  "/images/services/drains.jpg",
  "/images/services/electric-water-heaters.jpg",
  "/images/services/emergency-plumbing-repairs.jpg",
  "/images/services/expansion-tanks.jpg",
  "/images/services/faucet-installation-replacement.jpg",
  "/images/services/fixture-supply-line-replacement.jpg",
  "/images/services/galvanized-pipe-replacement.jpg",
  "/images/services/garbage-disposal-installation-replacement.jpg",
  "/images/services/gas-appliance-connections.jpg",
  "/images/services/gas-piping.jpg",
  "/images/services/gas-water-heaters.jpg",
  "/images/services/heat-pump-hybrid-water-heaters.jpg",
  "/images/services/hidden-leaks.jpg",
  "/images/services/hot-water-recirculation.jpg",
  "/images/services/hydro-jetting.jpg",
  "/images/services/hydronic-heating-plumbing.jpg",
  "/images/services/kitchen-plumbing.jpg",
  "/images/services/kitchen-remodel-plumbing.jpg",
  "/images/services/laundry-boxes-drain-pans.jpg",
  "/images/services/laundry-plumbing.jpg",
  "/images/services/leak-detection-diagnostics.jpg",
  "/images/services/main-water-line-replacement-or-repair.jpg",
  "/images/services/main-water-shutoff-replacement.jpg",
  "/images/services/natural-gas-line-installation-repair.jpg",
  "/images/services/permit-related-plumbing-work.jpg",
  "/images/services/pex-a-repiping.jpg",
  "/images/services/plumbing-inspections-troubleshooting.jpg",
  "/images/services/plumbing-remodels.jpg",
  "/images/services/plumbing-vent-alterations.jpg",
  "/images/services/pressure-reducing-valves.jpg",
  "/images/services/radiant-floor-heating-plumbing.jpg",
  "/images/services/repipes.jpg",
  "/images/services/sewer-drain-camera-inspections.jpg",
  "/images/services/shower-valve-installation-replacement.jpg",
  "/images/services/tankless-systems.jpg",
  "/images/services/thermostatic-tempering-valves.jpg",
  "/images/services/toilet-installation-replacement.jpg",
  "/images/services/toilet-repair.jpg",
  "/images/services/tub-shower-plumbing.jpg",
  "/images/services/unusual-problems.jpg",
  "/images/services/utility-sink-installation.jpg",
  "/images/services/valves.jpg",
  "/images/services/waste-and-vent-piping.jpg",
  "/images/services/water-heater-maintenance-flushing.jpg",
  "/images/services/water-heater-repair-replacement.jpg",
  "/images/services/water-heaters.jpg",
  "/images/services/water-line-leak-repair.jpg",
  "/images/services/water-pressure-diagnosis-repair.jpg",
  "/images/services/water-pressure.jpg",
  "/images/services/water-service-repair.jpg",
  "/images/services/water-service-replacement.jpg",
  "/images/services/water-service.jpg",
  "/images/services/whole-house-repiping-or-replacement.jpg",
  "/images/services/whole-house-repiping.jpg",
] as const;

const RELATED_BY_SERVICE: Record<string, readonly string[]> = {
  "water-heaters": [
    "water-heater-repair-replacement",
    "50-gallon-water-heater-leak-repair-or-replacement",
    "gas-water-heaters",
    "electric-water-heaters",
    "heat-pump-hybrid-water-heaters",
    "tankless-systems",
    "hot-water-recirculation",
    "expansion-tanks",
    "water-heater-maintenance-flushing",
    "thermostatic-tempering-valves",
  ],
  "50-gallon-water-heater-leak-repair-or-replacement": [
    "water-heaters",
    "water-heater-repair-replacement",
    "gas-water-heaters",
    "electric-water-heaters",
    "expansion-tanks",
    "water-heater-maintenance-flushing",
  ],
  "water-heater-repair-replacement": [
    "water-heaters",
    "50-gallon-water-heater-leak-repair-or-replacement",
    "gas-water-heaters",
    "electric-water-heaters",
    "tankless-systems",
    "expansion-tanks",
  ],
  "gas-water-heaters": [
    "water-heaters",
    "electric-water-heaters",
    "tankless-systems",
    "gas-piping",
    "gas-appliance-connections",
  ],
  "electric-water-heaters": [
    "water-heaters",
    "heat-pump-hybrid-water-heaters",
    "tankless-systems",
    "hot-water-recirculation",
  ],
  "heat-pump-hybrid-water-heaters": [
    "electric-water-heaters",
    "water-heaters",
    "tankless-systems",
    "hot-water-recirculation",
  ],
  "tankless-systems": [
    "water-heaters",
    "gas-water-heaters",
    "hot-water-recirculation",
    "expansion-tanks",
  ],
  "water-heater-maintenance-flushing": [
    "water-heaters",
    "water-heater-repair-replacement",
    "expansion-tanks",
  ],
  "hot-water-recirculation": [
    "water-heaters",
    "tankless-systems",
    "thermostatic-tempering-valves",
  ],
  "hidden-leaks": [
    "leak-detection-diagnostics",
    "water-line-leak-repair",
    "emergency-plumbing-repairs",
    "water-service-repair",
  ],
  "leak-detection-diagnostics": [
    "hidden-leaks",
    "water-line-leak-repair",
    "sewer-drain-camera-inspections",
  ],
  drains: ["drain-cleaning", "drain-repair-replacement", "hydro-jetting", "sewer-drain-camera-inspections"],
  "drain-cleaning": ["drains", "hydro-jetting", "drain-repair-replacement"],
  "drain-repair-replacement": ["drains", "drain-cleaning", "waste-and-vent-piping"],
  "hydro-jetting": ["drain-cleaning", "drains", "sewer-drain-camera-inspections"],
  "sewer-drain-camera-inspections": ["drains", "hydro-jetting", "leak-detection-diagnostics"],
  "water-service": [
    "water-service-repair",
    "water-service-replacement",
    "main-water-line-replacement-or-repair",
    "main-water-shutoff-replacement",
    "water-pressure",
  ],
  "water-service-repair": [
    "water-service",
    "water-service-replacement",
    "main-water-line-replacement-or-repair",
    "water-line-leak-repair",
  ],
  "water-service-replacement": [
    "water-service",
    "water-service-repair",
    "main-water-line-replacement-or-repair",
    "main-water-shutoff-replacement",
  ],
  "main-water-line-replacement-or-repair": [
    "water-service",
    "water-service-repair",
    "water-service-replacement",
    "main-water-shutoff-replacement",
    "water-line-leak-repair",
  ],
  "water-pressure": [
    "water-pressure-diagnosis-repair",
    "pressure-reducing-valves",
    "main-water-shutoff-replacement",
  ],
  "water-pressure-diagnosis-repair": ["water-pressure", "pressure-reducing-valves", "valves"],
  "pressure-reducing-valves": ["water-pressure", "valves", "main-water-shutoff-replacement"],
  valves: ["pressure-reducing-valves", "angle-stop-replacement", "fixture-supply-line-replacement"],
  repiping: [
    "whole-house-repiping",
    "whole-house-repiping-or-replacement",
    "pex-a-repiping",
    "copper-pipe-repair-replacement",
    "galvanized-pipe-replacement",
  ],
  "whole-house-repiping": [
    "repipes",
    "whole-house-repiping-or-replacement",
    "pex-a-repiping",
    "copper-pipe-repair-replacement",
  ],
  "whole-house-repiping-or-replacement": [
    "repiping",
    "whole-house-repiping",
    "pex-a-repiping",
    "copper-pipe-repair-replacement",
    "galvanized-pipe-replacement",
  ],
  "pex-a-repiping": [
    "whole-house-repiping",
    "whole-house-repiping-or-replacement",
    "repipes",
    "copper-pipe-repair-replacement",
  ],
  "copper-pipe-repair-replacement": [
    "pex-a-repiping",
    "galvanized-pipe-replacement",
    "whole-house-repiping-or-replacement",
    "repipes",
  ],
  "galvanized-pipe-replacement": [
    "copper-pipe-repair-replacement",
    "pex-a-repiping",
    "whole-house-repiping",
    "whole-house-repiping-or-replacement",
  ],
  "gas-piping": [
    "natural-gas-line-installation-repair",
    "gas-appliance-connections",
    "cooktop-range-gas-connections",
    "gas-water-heaters",
  ],
  "natural-gas-line-installation-repair": ["gas-piping", "gas-appliance-connections", "cooktop-range-gas-connections"],
  "gas-appliance-connections": ["gas-piping", "cooktop-range-gas-connections", "natural-gas-line-installation-repair"],
  "bathroom-plumbing": [
    "toilet-repair",
    "toilet-installation-replacement",
    "shower-valve-installation-replacement",
    "tub-shower-plumbing",
    "bidet-installation",
  ],
  "kitchen-plumbing": [
    "faucet-installation-replacement",
    "dishwasher-installation-plumbing",
    "garbage-disposal-installation-replacement",
    "kitchen-remodel-plumbing",
  ],
  "plumbing-remodels": ["bathroom-remodel-plumbing", "kitchen-remodel-plumbing", "plumbing-inspections-troubleshooting"],
  "emergency-plumbing-repairs": ["hidden-leaks", "water-line-leak-repair", "drain-cleaning"],
};

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function slugToImage(slug: string): string {
  if (slug === "repiping") return "/images/services/repipes.jpg";
  return `/images/services/${slug}.jpg`;
}

function imageExists(path: string): boolean {
  return (SERVICE_IMAGES as readonly string[]).includes(path);
}

function relatedPool(serviceSlug: string): string[] {
  const related = RELATED_BY_SERVICE[serviceSlug] ?? [];
  const paths = related.map(slugToImage).filter(imageExists);
  if (paths.length >= 3) return paths;
  return [...paths, ...SERVICE_IMAGES.filter((img) => !paths.includes(img))];
}

export type ServiceAreaSectionImages = {
  onSite: { image: string; imageAlt: string };
  callNow: { image: string; imageAlt: string };
  whyChooseUs: { image: string; imageAlt: string };
  /** Optional alternate for Case close so it is not identical to Local file. */
  caseClose: { image: string; imageAlt: string };
};

/**
 * Deterministically picks distinct related images for the three media sections
 * (plus Case close) on a service×area page.
 */
export function getServiceAreaSectionImages(
  serviceSlug: string,
  areaSlug: string,
  serviceName: string,
  areaName: string,
  primaryImage: string,
): ServiceAreaSectionImages {
  const pool = relatedPool(serviceSlug).filter((img) => img !== primaryImage);
  const seed = hashSeed(`${serviceSlug}/${areaSlug}`);
  const picks: string[] = [];

  for (let i = 0; picks.length < 4 && i < pool.length + SERVICE_IMAGES.length; i += 1) {
    const candidate =
      pool[(seed + i * 7) % pool.length] ??
      SERVICE_IMAGES[(seed + i * 11) % SERVICE_IMAGES.length];
    if (!picks.includes(candidate) && candidate !== primaryImage) {
      picks.push(candidate);
    }
  }

  while (picks.length < 4) {
    const fallback = SERVICE_IMAGES[(seed + picks.length * 13) % SERVICE_IMAGES.length];
    if (!picks.includes(fallback) && fallback !== primaryImage) picks.push(fallback);
    else picks.push(SERVICE_IMAGES[(picks.length * 17) % SERVICE_IMAGES.length]);
  }

  return {
    onSite: {
      image: picks[0],
      imageAlt: `On-site ${serviceName.toLowerCase()} investigation in ${areaName}`,
    },
    callNow: {
      image: picks[1],
      imageAlt: `${serviceName} service call in ${areaName}`,
    },
    whyChooseUs: {
      image: picks[2],
      imageAlt: `Why choose Private I Plumbing for ${serviceName.toLowerCase()} in ${areaName}`,
    },
    caseClose: {
      image: picks[3],
      imageAlt: `Closing a ${serviceName.toLowerCase()} case in ${areaName}`,
    },
  };
}
