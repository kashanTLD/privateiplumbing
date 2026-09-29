import type { DetailField } from "@/lib/types";

export const details = {
  eyebrow: "File details",
  title: "What you can count on",
  lede: "The trust file — how we show up, how we work, and what we leave behind.",
  header: "Confidential · Service file",
  stamp: "Verified",
  note: "Credentials and guarantees can be confirmed on request. Placeholder details until licensing copy is finalized.",
  fields: [
    {
      label: "Licensed & insured",
      text: "Professional residential plumbing under proper licensing and coverage for the work we take on.",
    },
    {
      label: "Diagnosis-first",
      text: "We investigate before we sell a repair. The cause is identified, then the solution is recommended.",
    },
    {
      label: "Written scope",
      text: "You see what we found and what we propose to fix — before the work proceeds.",
    },
    {
      label: "Respect for the home",
      text: "Shoe covers, clean work areas, and a site left as orderly as we found it — or better.",
    },
    {
      label: "Clear communication",
      text: "Plain language on findings, options, and timing. No mystery after the investigation.",
    },
  ] satisfies DetailField[],
} as const;
