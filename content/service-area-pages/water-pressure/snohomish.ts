import type { ServiceAreaPageContent } from "@/lib/types";

/** Content for `/services/water-pressure/snohomish` */
export const page: ServiceAreaPageContent = {
  title: "Water pressure in Snohomish",
  eyebrow: "Open file · Snohomish",
  summary: "Water pressure cases in Snohomish: High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source. Snohomish WA residential plumbing: when water, pressure, or drainage does not add up, we open the file.",
  caseTitle: "The Case of the Disappearing Water Pressure",
  servingNote: "Serving Snohomish as part of Seattle & the Pacific Northwest.",
  evidenceHeading: "Clues we see in Snohomish",
  evidence: [
    "Weak flow at multiple fixtures",
    "Pressure that spikes then drops",
    "Hammering or banging in the lines",
    "Regulator or PRV symptoms",
    "Pressure that changes by time of day",
  ],
  investigationHeading: "Local case work",
  investigation: "We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream. For Snohomish homes, we apply the same evidence-first method used across Seattle & the Pacific Northwest.",
  solutionHeading: "Closing the file",
  solution: "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure. That close applies to Snohomish files as well.",
  sections: [
    {
      id: "local-file",
      eyebrow: "Local file",
      heading: "Water pressure across Snohomish",
      paragraphs: [
        "Snohomish is part of our Seattle & the Pacific Northwest jurisdiction. When water pressure symptoms show up in Snohomish homes, we open a case the same way we would anywhere else — evidence first, then diagnosis, then the fix.",
        "Snohomish WA residential plumbing: when water, pressure, or drainage does not add up, we open the file. That local context helps us ask better questions, but it never replaces a proper investigation of your water pressure problem.",
      ],
      image: "/images/services/water-pressure.jpg",
      imageAlt: "Water pressure work in Snohomish",
    },
    {
      id: "what-to-expect",
      eyebrow: "On site",
      heading: "What to expect for water pressure in Snohomish",
      paragraphs: [
        "On a Snohomish visit we gather what you have already noticed, inspect the system, and separate symptoms from cause. We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream.",
        "You leave with a clear explanation of what the evidence showed and what we recommend next — repair, replacement, or further investigation — before major work begins.",
      ],
      image: "/images/services/main-water-shutoff-replacement.jpg",
      imageAlt: "On-site water pressure investigation in Snohomish",
    },
    {
      id: "how-we-close",
      eyebrow: "Case close",
      heading: "How we close water pressure cases in Snohomish",
      paragraphs: [
        "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure.",
        "For Snohomish homes, that means a finished repair you can trust and a file you understand — not a quick patch that reopens next month.",
      ],
      image: "/images/services/whole-house-repiping.jpg",
      imageAlt: "Closing a water pressure case in Snohomish",
    },
  ],
  faqs: {
    eyebrow: "Local questions",
    title: "Water pressure FAQs · Snohomish",
    lede: "Straight answers for Snohomish homes dealing with water pressure.",
    items: [
      {
        id: "01",
        question: "Do you handle water pressure in Snohomish?",
        answer: "Yes. Snohomish is inside our service area. We investigate and complete water pressure work for Snohomish homes across Seattle & the Pacific Northwest.",
      },
      {
        id: "02",
        question: "How fast can you respond in Snohomish?",
        answer: "Urgent water damage and active leaks get priority. Other water pressure cases in Snohomish are scheduled so we can investigate properly. Tell us what you are seeing when you call.",
      },
      {
        id: "03",
        question: "What should I prepare before the visit?",
        answer: "Note when the symptoms started, which fixtures are affected, and any recent work nearby. For water pressure, that early evidence helps us work the Snohomish case faster.",
      },
      {
        id: "04",
        question: "Is the approach different from other plumbers?",
        answer: "We diagnose before we repair. In Snohomish, water pressure calls still follow evidence → investigation → solution — not guess-and-replace.",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "The difference",
    title: "Why open a water pressure case with us in Snohomish",
    lede: "Don't guess. Investigate. The repair comes after the cause is clear — including for Snohomish homes.",
    points: [
      {
        step: "01",
        title: "Diagnosis before repair",
        text: "We name the water pressure problem before the wrench turns. Snohomish homes deserve a clear cause, not a hopeful swap.",
      },
      {
        step: "02",
        title: "Real cause, not guesswork",
        text: "Symptoms are clues. We follow the evidence through your system until the failed part of the water pressure case is identified.",
      },
      {
        step: "03",
        title: "Documented local work",
        text: "Scope, findings, and the fix — left clear for Snohomish homes so you know what was found and what was done.",
      },
      {
        step: "04",
        title: "Snohomish residential focus",
        text: "We work Snohomish homes as part of Seattle & the Pacific Northwest. Residential plumbing, handled like a case file.",
      },
    ],
  },
  callNow: {
    heading: "Call now for water pressure in Snohomish",
    paragraphs: ["If water pressure clues are stacking up in Snohomish, call Private I Plumbing. Tell us what you are seeing — we will investigate the evidence and move the case toward a clear fix."],
    image: "/images/services/water-pressure-diagnosis-repair.jpg",
    imageAlt: "Water pressure service call in Snohomish",
  },
  ourServiceArea: {
    eyebrow: "Our service area",
    heading: "Water pressure in Snohomish & nearby",
    paragraphs: ["We take water pressure cases for Snohomish homes as part of Seattle & the Pacific Northwest. Same jurisdiction, same evidence-first method — local context without shortcut diagnosis."],
  },
  whyChooseUsSummary: {
    heading: "Why choose us for water pressure in Snohomish",
    paragraphs: ["Private I Plumbing investigates water pressure problems in Snohomish before the wrench turns. Evidence first, then diagnosis, then the fix — so Snohomish homes get a clear cause and a repair that holds."],
    image: "/images/services/pressure-reducing-valves.jpg",
    imageAlt: "Why choose Private I Plumbing for water pressure in Snohomish",
  },
  ctaPrimary: {
    eyebrow: "Open the file",
    heading: "Need water pressure help in Snohomish?",
    text: "Tell us what you are seeing. We will investigate water pressure issues for Snohomish homes and recommend the right fix.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(425) 220-9489",
    secondaryHref: "tel:+14252209489",
  },
  ctaSecondary: {
    eyebrow: "Direct line",
    heading: "Ready to close the Snohomish case?",
    text: "Request service or call. We take water pressure cases across Seattle & the Pacific Northwest, including Snohomish.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(425) 220-9489",
    secondaryHref: "tel:+14252209489",
  },
  nearbyEyebrow: "Same case · other jurisdictions",
  nearbyTitle: "Water pressure nearby",
  backLabel: "← All water pressure areas",
  metaTitle: "Water pressure in Snohomish",
  metaDescription: "Water pressure in Snohomish. High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source. Serving Snohomish and Seattle & the Pacific Northwest.",
};
