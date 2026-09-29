import type { FaqItem } from "@/lib/types";
import { site } from "./site";

export const faq = {
  eyebrow: "Interrogatory",
  title: "Questions we hear",
  lede: "Straight answers before you open a case.",
  items: [
    {
      id: "01",
      question: "When should I call?",
      answer:
        "Call when you see water where it should not be, pressure that changed, a heater that failed, drains that will not clear, or anything that feels like a plumbing mystery. Early evidence is easier to read.",
    },
    {
      id: "02",
      question: "How is this different from a quick quote?",
      answer:
        "We investigate first. Symptoms are clues — we follow them to the cause, name the diagnosis, then recommend the repair. Guess-and-replace is not the method.",
    },
    {
      id: "03",
      question: "Where do you work?",
      answer: `${site.serviceArea}. If you are near our jurisdiction and unsure, call — we will tell you whether we can take the case.`,
    },
    {
      id: "04",
      question: "Emergency or scheduled?",
      answer:
        "Urgent water damage and active leaks get priority. Other cases are scheduled so we can investigate properly. Tell us what you are seeing when you call.",
    },
    {
      id: "05",
      question: "What happens on site?",
      answer:
        "We gather evidence, investigate the cause, explain the diagnosis, and propose a clear solution. You decide how to proceed once the file is open.",
    },
    {
      id: "06",
      question: "How does pricing work?",
      answer:
        "Diagnosis comes before the bill for major work. You get a clear scope for the recommended repair. Placeholder policy until final pricing copy is set.",
    },
  ] satisfies FaqItem[],
} as const;
