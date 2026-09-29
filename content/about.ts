import { site } from "./site";

export const about = {
  eyebrow: "The agency",
  headline: "Plumbing leaves clues.",
  lede: "Private I Plumbing is a residential plumbing company built on a detective idea: every problem has a cause, and the cause is what we find first.",
  fileLabel: "File · Agency",
  paragraphs: [
    "We are not trying to look like every other plumbing contractor. The private-investigator theme is the brand — sophisticated, black and gold, Pacific Northwest — not a costume.",
    "A leak leaves evidence. A failed water heater has a cause. Low pressure has clues. We investigate the problem, name the diagnosis, and solve the case.",
    `Based in ${site.serviceArea}, we take residential calls seriously and leave the work documented.`,
  ],
} as const;
