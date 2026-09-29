import type { ServiceArea } from "@/lib/types";
import { site } from "./site";

export const areas = {
  eyebrow: "Jurisdiction",
  title: "Where we take cases",
  lede: `${site.serviceArea}. If you are nearby and seeing water, pressure, or plumbing that does not add up — open a file.`,
  note: "Not sure we cover your neighborhood? Call and ask. We will tell you straight.",
  list: [
    { name: "Seattle" },
    { name: "Bellevue" },
    { name: "Kirkland" },
    { name: "Redmond" },
    { name: "Renton" },
    { name: "Tacoma" },
    { name: "Everett" },
    { name: "Eastside" },
    { name: "South King" },
    { name: "North King" },
  ] satisfies ServiceArea[],
} as const;
