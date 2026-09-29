import type { ServiceArea } from "@/lib/types";
import { site } from "./site";

export const areas = {
  eyebrow: "Jurisdiction",
  title: "Where we take cases",
  lede: `${site.serviceArea}. If you are nearby and seeing water, pressure, or plumbing that does not add up — open a file.`,
  note: "Not sure we cover your neighborhood? Call and ask. We will tell you straight.",
  list: [
    {
      slug: "seattle",
      name: "Seattle",
      lat: 47.6062,
      lng: -122.3321,
      summary:
        "Residential plumbing investigations across Seattle — from aging service lines to water heaters, drains, and pressure cases.",
    },
    {
      slug: "bellevue",
      name: "Bellevue",
      lat: 47.6101,
      lng: -122.2015,
      summary:
        "Bellevue homes with leaks, pressure changes, tankless issues, or code corrections — investigated and repaired with the same case-file approach.",
    },
    {
      slug: "kirkland",
      name: "Kirkland",
      lat: 47.6769,
      lng: -122.206,
      summary:
        "Kirkland residential calls for hidden leaks, valves, water service, and other plumbing problems that need a clear diagnosis.",
    },
    {
      slug: "redmond",
      name: "Redmond",
      lat: 47.674,
      lng: -122.1215,
      summary:
        "Redmond plumbing cases from water heaters to repipes — followed from evidence through solution.",
    },
    {
      slug: "renton",
      name: "Renton",
      lat: 47.4829,
      lng: -122.2171,
      summary:
        "Renton homes dealing with drains, pressure, service-line failures, and related residential plumbing mysteries.",
    },
    {
      slug: "tacoma",
      name: "Tacoma",
      lat: 47.2529,
      lng: -122.4443,
      summary:
        "Tacoma residential plumbing investigations when the symptom is clear but the cause still needs to be found.",
    },
    {
      slug: "everett",
      name: "Everett",
      lat: 47.9789,
      lng: -122.2021,
      summary:
        "Everett service area coverage for water heaters, leaks, gas piping, and other residential plumbing case types.",
    },
    {
      slug: "eastside",
      name: "Eastside",
      lat: 47.625,
      lng: -122.155,
      summary:
        "Eastside communities beyond the core cities — same investigative approach for residential plumbing problems.",
    },
    {
      slug: "south-king",
      name: "South King",
      lat: 47.3801,
      lng: -122.2348,
      summary:
        "South King County residential plumbing: when water, pressure, or drainage does not add up, we open the file.",
    },
    {
      slug: "north-king",
      name: "North King",
      lat: 47.7557,
      lng: -122.2497,
      summary:
        "North King County homes with plumbing evidence that needs tracing — leaks, heaters, valves, and more.",
    },
  ] satisfies ServiceArea[],
} as const;
