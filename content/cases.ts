import type { CaseFile } from "@/lib/types";

/** Sample dossier for the layout. Replace with a completed job before treating it as a real case. */
export const featuredCase: CaseFile = {
  number: "04",
  title: "The Case of the Water Where It Shouldn't Be",
  service: "Water heater",
  case: "The customer found water on the floor beside a tank that was still making hot water.",
  evidence: [
    "Corrosion at the base of the tank",
    "Age past a typical service life",
    "Moisture limited to the heater closet",
  ],
  investigation:
    "Private I Plumbing traced the water to the tank itself, not a supply line or a drain.",
  solution:
    "The failed water heater was replaced, and the connections were redone correctly.",
  placeholder: true,
};

/** Expand with completed jobs. Featured case is included for a single-file layout. */
export const cases: CaseFile[] = [featuredCase];

export const casesSection = {
  eyebrow: "Closed files",
  title: "Real jobs, told as cases",
  lede: "Actual service calls become case files — evidence, investigation, solution. Case closed.",
} as const;
