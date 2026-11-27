import { additionalServices } from "./additionalServices";
import type { Service } from "@/lib/types";

export const servicesIndex = {
  eyebrow: "Residential plumbing",
  title: "What we investigate and repair",
  lede: "Every call starts with a problem. Our work is to follow the clues, identify the cause, and complete the repair.",
  closingNote:
    "Not sure which file your problem belongs in? Tell us what you are seeing — we will open the case.",
} as const;

const coreServices: Service[] = [
  {
    slug: "water-heaters",
    name: "Water heaters",
    summary:
      "Leaking tanks, failing components, aging units, and heaters that no longer deliver the hot water your home needs.",
    image: "/images/services/water-heaters.jpg",
    evidence: [
      "Water at the base of the tank",
      "Rust or corrosion on fittings",
      "Inconsistent or no hot water",
      "Rumbling, popping, or unusual noise",
      "Age and prior repair history",
    ],
    investigation:
      "We inspect the tank, valves, anode, venting or combustion path, and supply connections to separate a failed component from a unit that has reached the end of reliable service.",
    solution:
      "Repair when the evidence supports it. Replace when the heater can no longer be trusted. Either way, the goal is dependable hot water and a clean close to the case.",
  },
  {
    slug: "hidden-leaks",
    name: "Hidden leaks",
    summary:
      "Water can travel away from its source before it becomes visible. We investigate the signs and trace the leak back to where the case began.",
    image: "/images/services/hidden-leaks.jpg",
    evidence: [
      "Unexplained wet spots or staining",
      "Musty odor or elevated humidity",
      "Higher-than-expected water use",
      "Soft flooring or damaged drywall",
      "Hissing or dripping with no clear source",
    ],
    investigation:
      "We follow the trail — moisture patterns, pressure checks, and system clues — until the origin of the leak is identified, not just the damage it left behind.",
    solution:
      "Once the source is confirmed, we repair or replace the failed section and help you understand what the evidence showed.",
  },
  {
    slug: "water-service",
    name: "Water service",
    summary:
      "The line connecting the meter to your home can fail, leak, or restrict flow. We investigate the service line when the evidence points beyond the fixtures.",
    image: "/images/services/water-service.jpg",
    evidence: [
      "Sudden loss of water pressure throughout the home",
      "Wet ground between the meter and the house",
      "Repeated unexplained water use",
      "Discolored water after ground disturbance",
      "Age or known material issues on the service line",
    ],
    investigation:
      "When fixtures and interior piping do not explain the symptoms, we turn attention to the service line — condition, routing, and failure points between the meter and the home.",
    solution:
      "Repair or replacement is scoped to the actual failure so the home’s water supply is restored correctly.",
  },
  {
    slug: "water-pressure",
    name: "Water pressure",
    summary:
      "High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source.",
    caseTitle: "The Case of the Disappearing Water Pressure",
    image: "/images/services/water-pressure.jpg",
    evidence: [
      "Weak flow at multiple fixtures",
      "Pressure that spikes then drops",
      "Hammering or banging in the lines",
      "Regulator or PRV symptoms",
      "Pressure that changes by time of day",
    ],
    investigation:
      "We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream.",
    solution:
      "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure.",
  },
  {
    slug: "repiping",
    name: "Repiping",
    summary:
      "Sometimes the problem is not one fixture or one connection. When the piping itself has become the issue, we investigate the condition of the system and determine the appropriate path forward.",
    image: "/images/services/repipes.jpg",
    evidence: [
      "Recurring leaks in different locations",
      "Pinholes or widespread corrosion",
      "Chronic low flow from scaled or restricted pipe",
      "Outdated or failing pipe materials",
      "Repairs that no longer keep up with the pattern",
    ],
    investigation:
      "We assess the system as a whole — materials, access, failure pattern, and scope — so you understand whether targeted repairs still make sense or a repipe is the cleaner close.",
    solution:
      "When repiping is the right call, we plan and execute the work to restore a reliable distribution system.",
  },
  {
    slug: "valves",
    name: "Valves",
    summary:
      "A valve that leaks, sticks, or fails to shut off can create a larger plumbing problem. We identify the failure and address the source.",
    image: "/images/services/valves.jpg",
    evidence: [
      "Drips at stems or packing",
      "Valves that will not fully close",
      "Seized shutoffs during an emergency",
      "Cross-threading or damaged connections",
      "Age-related failure at critical points",
    ],
    investigation:
      "We identify which valve failed, why it failed, and whether adjacent piping or fixtures are part of the same case file.",
    solution:
      "Failed valves are repaired or replaced so you can shut the system down when you need to — and so the leak stops at the source.",
  },
  {
    slug: "drains",
    name: "Drains",
    summary:
      "Slow drains and recurring backups leave clues. We investigate what is affecting the drainage system rather than simply treating the symptom.",
    image: "/images/services/drains.jpg",
    evidence: [
      "Slow drains in one or more fixtures",
      "Recurring backups after clearing",
      "Gurgling or venting symptoms",
      "Odors from drains or cleanouts",
      "History of roots, grease, or foreign material",
    ],
    investigation:
      "We look past the immediate clog to the pattern — location, frequency, and what returns after a temporary clear — to find what is actually restricting the line.",
    solution:
      "Clearing, repair, or further investigation is chosen based on the evidence so the drainage problem does not simply reopen the next week.",
  },
  {
    slug: "tankless-systems",
    name: "Tankless water heaters",
    summary:
      "Scale, fault codes, poor performance, and tankless water heaters that stop delivering reliable hot water can all point to an underlying issue.",
    image: "/images/services/tankless-systems.jpg",
    evidence: [
      "Error or fault codes on the unit",
      "Cold-water sandwiches or weak hot water",
      "Scale buildup and hard-water symptoms",
      "Ignition or combustion-related issues",
      "Skipped maintenance or filter neglect",
    ],
    investigation:
      "We read the system’s clues — codes, flow, temperature rise, and service history — to separate a maintenance issue from a component or installation failure.",
    solution:
      "Service, repair, or replacement guidance is based on what the unit is telling us, not guesswork.",
  },
  {
    slug: "gas-piping",
    name: "Gas piping",
    summary:
      "New gas lines, corrections, and related plumbing work completed according to the requirements of the job.",
    image: "/images/services/gas-piping.jpg",
    evidence: [
      "New appliance requiring a gas connection",
      "Undersized or outdated gas piping",
      "Corrections flagged during inspection",
      "Suspected leaks requiring professional attention",
      "Relocations tied to remodel or replacement work",
    ],
    investigation:
      "We review the load, routing, materials, and code requirements so gas work is sized and installed for the job at hand.",
    solution:
      "Piping is installed or corrected to meet the requirements of the appliance and the jurisdiction — then tested and left ready for use.",
  },
  {
    slug: "code-corrections",
    name: "Code corrections",
    summary:
      "When existing plumbing does not meet current requirements, we identify what needs to be corrected and bring the affected work up to code.",
    image: "/images/services/code-corrections.jpg",
    evidence: [
      "Failed or pending inspection items",
      "Permit-related correction lists",
      "Unsafe or noncompliant existing work",
      "Remodel uncovering outdated installations",
      "Insurance or sale contingencies tied to plumbing",
    ],
    investigation:
      "We review what was flagged, what the current requirements call for, and the cleanest path to compliant work without unnecessary scope.",
    solution:
      "Corrections are completed so the affected plumbing meets requirements and the file can close with the inspector — and with you.",
  },
  {
    slug: "unusual-problems",
    name: "Unusual problems",
    summary:
      "Not every plumbing problem follows a familiar pattern. When the symptoms do not match a standard failure, we investigate the case from the evidence up.",
    image: "/images/services/unusual-problems.jpg",
    evidence: [
      "Symptoms that do not match a single fixture",
      "Intermittent issues that come and go",
      "Prior repairs that never fully resolved it",
      "Cross-connections or odd system behavior",
      "Problems that started after other work nearby",
    ],
    investigation:
      "We start with what you are seeing, gather evidence without forcing a familiar label, and work the case until the cause is clear.",
    solution:
      "The repair follows the diagnosis — even when the problem does not fit a standard brochure category.",
  },
];

/** Core case types plus the extended residential catalog. */
export const services: Service[] = [...coreServices, ...additionalServices];

/** Water heater family shown as related service cards. */
export const waterHeaterServiceSlugs = [
  "gas-water-heaters",
  "electric-water-heaters",
  "heat-pump-hybrid-water-heaters",
  "tankless-systems",
  "water-heater-repair-replacement",
  "50-gallon-water-heater-leak-repair-or-replacement",
] as const;

export function getWaterHeaterServiceCards(excludeSlug?: string): Service[] {
  return waterHeaterServiceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service))
    .filter((service) => service.slug !== excludeSlug);
}

export function isWaterHeaterFamilyService(slug: string): boolean {
  return (
    slug === "water-heaters" ||
    (waterHeaterServiceSlugs as readonly string[]).includes(slug)
  );
}

/** Related water-line cards for the main water line service page. */
const mainWaterLineRelatedSlugs = [
  "water-service",
  "water-service-repair",
  "water-service-replacement",
  "main-water-shutoff-replacement",
  "water-line-leak-repair",
] as const;

export function getMainWaterLineRelatedCards(): Service[] {
  return mainWaterLineRelatedSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service));
}

/** Related repiping cards for the whole-house repiping or replacement service page. */
const wholeHouseRepipingOrReplacementRelatedSlugs = [
  "repiping",
  "whole-house-repiping",
  "pex-a-repiping",
  "copper-pipe-repair-replacement",
  "galvanized-pipe-replacement",
] as const;

export function getWholeHouseRepipingOrReplacementRelatedCards(): Service[] {
  return wholeHouseRepipingOrReplacementRelatedSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service));
}

export const closingService: Service = {
  slug: "not-listed",
  name: "Tell us what you are seeing",
  summary:
    "If the problem does not match anything on this rail, it is still a case we can open.",
  image: "/images/services/not-listed.jpg",
  evidence: ["Symptoms that do not fit a listed case type"],
  investigation:
    "Describe what you are seeing. We will open a file and determine the right path from the evidence.",
  solution: "Every leak — and every odd plumbing symptom — tells a story. We are here to read it.",
};
