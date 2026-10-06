import type { ServiceArea } from "@/lib/types";
import { site } from "./site";

export const areas = {
  eyebrow: "Jurisdiction",
  title: "Where we take cases",
  lede: `${site.serviceArea}. If you are nearby and seeing water, pressure, or plumbing that does not add up — open a file.`,
  note: "Not sure we cover your neighborhood? Call and ask. We will tell you straight.",
  list: [
    {
      slug: "arlington",
      name: "Arlington",
      lat: 48.1987,
      lng: -122.1251,
      summary:
        "Residential plumbing investigations in Arlington WA — leaks, water heaters, drains, and pressure cases handled with the same evidence-first approach.",
    },
    {
      slug: "bellevue",
      name: "Bellevue",
      lat: 47.6101,
      lng: -122.2015,
      summary:
        "Bellevue WA homes with leaks, pressure changes, tankless issues, or code corrections — investigated and repaired with the same case-file approach.",
    },
    {
      slug: "bothell",
      name: "Bothell",
      lat: 47.7601,
      lng: -122.2054,
      summary:
        "Bothell WA residential calls for hidden leaks, water service, valves, and other plumbing problems that need a clear diagnosis.",
    },
    {
      slug: "edmonds",
      name: "Edmonds",
      lat: 47.8107,
      lng: -122.3774,
      summary:
        "Edmonds WA plumbing cases from water heaters to drains — followed from evidence through solution.",
    },
    {
      slug: "everett",
      name: "Everett",
      lat: 47.9789,
      lng: -122.2021,
      summary:
        "Everett WA service area coverage for water heaters, leaks, gas piping, and other residential plumbing case types.",
    },
    {
      slug: "issaquah",
      name: "Issaquah",
      lat: 47.5301,
      lng: -122.0326,
      summary:
        "Issaquah WA homes dealing with pressure, leaks, heaters, and remodel plumbing that needs a straight diagnosis.",
    },
    {
      slug: "kenmore",
      name: "Kenmore",
      lat: 47.7573,
      lng: -122.244,
      summary:
        "Kenmore WA residential plumbing investigations when the symptom is clear but the cause still needs to be found.",
    },
    {
      slug: "kirkland",
      name: "Kirkland",
      lat: 47.6769,
      lng: -122.206,
      summary:
        "Kirkland WA residential calls for hidden leaks, valves, water service, and other plumbing problems that need a clear diagnosis.",
    },
    {
      slug: "lake-forest-park",
      name: "Lake Forest Park",
      lat: 47.7565,
      lng: -122.2809,
      summary:
        "Lake Forest Park WA homes with leaks, drains, heaters, and service-line issues — opened and closed like a case file.",
    },
    {
      slug: "lynnwood",
      name: "Lynnwood",
      lat: 47.8209,
      lng: -122.3151,
      summary:
        "Lynnwood WA plumbing investigations across water heaters, drains, pressure, and related residential case types.",
    },
    {
      slug: "marysville",
      name: "Marysville",
      lat: 48.0518,
      lng: -122.1771,
      summary:
        "Marysville WA residential plumbing: when water, pressure, or drainage does not add up, we open the file.",
    },
    {
      slug: "mercer-island",
      name: "Mercer Island",
      lat: 47.5707,
      lng: -122.2221,
      summary:
        "Mercer Island WA homes with leaks, pressure changes, remodel plumbing, or code corrections — investigated carefully.",
    },
    {
      slug: "mill-creek",
      name: "Mill Creek",
      lat: 47.8601,
      lng: -122.2043,
      summary:
        "Mill Creek WA residential calls for heaters, valves, drains, and other plumbing problems that need diagnosis first.",
    },
    {
      slug: "monroe",
      name: "Monroe",
      lat: 47.8554,
      lng: -121.9709,
      summary:
        "Monroe WA plumbing cases from service lines to water heaters — followed from evidence through solution.",
    },
    {
      slug: "mountlake-terrace",
      name: "Mountlake Terrace",
      lat: 47.7882,
      lng: -122.3087,
      summary:
        "Mountlake Terrace WA homes dealing with leaks, drains, pressure, and related residential plumbing mysteries.",
    },
    {
      slug: "mukilteo",
      name: "Mukilteo",
      lat: 47.9445,
      lng: -122.3046,
      summary:
        "Mukilteo WA residential plumbing investigations when fixtures, lines, or heaters stop telling a simple story.",
    },
    {
      slug: "newcastle",
      name: "Newcastle",
      lat: 47.5389,
      lng: -122.1557,
      summary:
        "Newcastle WA homes with leaks, heaters, remodel plumbing, and pressure issues — handled with the same case-file approach.",
    },
    {
      slug: "redmond",
      name: "Redmond",
      lat: 47.674,
      lng: -122.1215,
      summary:
        "Redmond WA plumbing cases from water heaters to repipes — followed from evidence through solution.",
    },
    {
      slug: "sammamish",
      name: "Sammamish",
      lat: 47.6163,
      lng: -122.0356,
      summary:
        "Sammamish WA residential plumbing investigations across heaters, drains, leaks, and pressure cases.",
    },
    {
      slug: "seattle",
      name: "Seattle",
      lat: 47.6062,
      lng: -122.3321,
      summary:
        "Residential plumbing investigations across Seattle WA — from aging service lines to water heaters, drains, and pressure cases.",
    },
    {
      slug: "shoreline",
      name: "Shoreline",
      lat: 47.7557,
      lng: -122.349,
      summary:
        "Shoreline WA homes with leaks, valves, heaters, and service-line failures — investigated and repaired with clear findings.",
    },
    {
      slug: "snohomish",
      name: "Snohomish",
      lat: 47.9129,
      lng: -122.0982,
      summary:
        "Snohomish WA residential plumbing: when water, pressure, or drainage does not add up, we open the file.",
    },
    {
      slug: "woodinville",
      name: "Woodinville",
      lat: 47.7543,
      lng: -122.1635,
      summary:
        "Woodinville WA plumbing cases from hidden leaks to water heaters — evidence first, then the fix.",
    },
  ] satisfies ServiceArea[],
} as const;
