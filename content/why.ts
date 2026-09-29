import type { WhyPoint } from "@/lib/types";

export const why = {
  eyebrow: "The difference",
  title: "Why open a case with us",
  lede: "Don't guess. Investigate. The repair comes after the cause is clear.",
  ghost: "DON'T GUESS.",
  points: [
    {
      step: "01",
      title: "Diagnosis before repair",
      text: "We name the problem before the wrench turns. The house tells a story; we read it first.",
    },
    {
      step: "02",
      title: "Real cause, not guesswork",
      text: "Symptoms are clues. We follow the evidence to the pipe, valve, heater, or line that failed.",
    },
    {
      step: "03",
      title: "Documented work",
      text: "Scope, findings, and the fix — left clear so you know what was found and what was done.",
    },
    {
      step: "04",
      title: "Local residential focus",
      text: "Seattle and the Pacific Northwest homes we know. Residential plumbing, handled like a case file.",
    },
  ] satisfies WhyPoint[],
} as const;
