import type { ServiceAreaPageContent } from "@/lib/types";

/** Content for `/services/water-pressure/renton` */
export const page: ServiceAreaPageContent = {
  title: "Water pressure in Renton",
  eyebrow: "Open file · Renton",
  summary: "High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source. In Renton, that means a local case file — renton homes dealing with drains, pressure, service-line failures, and related residential plumbing mysteries.",
  caseTitle: "The Case of the Disappearing Water Pressure",
  servingNote: "Serving Renton as part of Seattle & the Pacific Northwest.",
  evidenceHeading: "Clues we see in Renton",
  evidence: [
    "Weak flow at multiple fixtures",
    "Pressure that spikes then drops",
    "Hammering or banging in the lines",
    "Regulator or PRV symptoms",
    "Pressure that changes by time of day",
  ],
  investigationHeading: "Local case work",
  investigation: "We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream. Homes in Renton are handled with the same thorough diagnosis — no shortcuts because of zip code.",
  solutionHeading: "Closing the file",
  solution: "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure. Renton clients get a clear account of what we found and what we fixed.",
  sections: [
    {
      id: "local-file",
      eyebrow: "Local file",
      heading: "Water pressure across Renton",
      paragraphs: [
        "Renton is part of our Seattle & the Pacific Northwest jurisdiction. When water pressure symptoms show up in Renton households, we open a case the same way we would anywhere else — evidence first, then diagnosis, then the fix.",
        "Renton homes dealing with drains, pressure, service-line failures, and related residential plumbing mysteries. That local context helps us ask better questions, but it never replaces a proper investigation of your water pressure problem.",
      ],
      image: "/images/services/water-pressure.jpg",
      imageAlt: "Water pressure work in Renton",
    },
    {
      id: "what-to-expect",
      eyebrow: "On site",
      heading: "What to expect for water pressure in Renton",
      paragraphs: [
        "On a Renton visit we gather what you have already noticed, inspect the system, and separate symptoms from cause. We measure, isolate, and compare — fixture by fixture when needed — to determine whether the issue is a regulator, restriction, supply condition, or something farther upstream.",
        "You leave with a clear explanation of what the evidence showed and what we recommend next — repair, replacement, or further investigation — before major work begins.",
      ],
      image: "/images/services/water-pressure-diagnosis-repair.jpg",
      imageAlt: "On-site water pressure investigation in Renton",
    },
    {
      id: "how-we-close",
      eyebrow: "Case close",
      heading: "How we close water pressure cases in Renton",
      paragraphs: [
        "The fix matches the diagnosis: adjustment, repair, or replacement that restores safe, usable pressure.",
        "For Renton households, that means a finished repair you can trust and a file you understand — not a quick patch that reopens next month.",
      ],
      image: "/images/services/garbage-disposal-installation-replacement.jpg",
      imageAlt: "Closing a water pressure case in Renton",
    },
  ],
  faqs: {
    eyebrow: "Local questions",
    title: "Water pressure FAQs · Renton",
    lede: "Straight answers for Renton households dealing with water pressure.",
    items: [
      {
        id: "01",
        question: "Do you handle water pressure in Renton?",
        answer: "Yes. Renton is inside our service area. We investigate and repair water pressure for Renton households across Seattle & the Pacific Northwest.",
      },
      {
        id: "02",
        question: "How fast can you respond in Renton?",
        answer: "Urgent water damage and active leaks get priority. Other water pressure cases in Renton are scheduled so we can investigate properly. Tell us what you are seeing when you call.",
      },
      {
        id: "03",
        question: "What should I prepare before the visit?",
        answer: "Note when the symptoms started, which fixtures are affected, and any recent work nearby. For water pressure, that early evidence helps us work the Renton case faster.",
      },
      {
        id: "04",
        question: "Is the approach different from other plumbers?",
        answer: "We diagnose before we repair. In Renton, water pressure calls still follow evidence → investigation → solution — not guess-and-replace.",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "The difference",
    title: "Why open a water pressure case with us in Renton",
    lede: "Don't guess. Investigate. The repair comes after the cause is clear — including for Renton households.",
    points: [
      {
        step: "01",
        title: "Diagnosis before repair",
        text: "We name the water pressure problem before the wrench turns. Renton homes deserve a clear cause, not a hopeful swap.",
      },
      {
        step: "02",
        title: "Real cause, not guesswork",
        text: "Symptoms are clues. We follow the evidence through your system until the failed part of the water pressure case is identified.",
      },
      {
        step: "03",
        title: "Documented local work",
        text: "Scope, findings, and the fix — left clear for Renton households so you know what was found and what was done.",
      },
      {
        step: "04",
        title: "Renton residential focus",
        text: "We work Renton households as part of Seattle & the Pacific Northwest. Residential plumbing, handled like a case file.",
      },
    ],
  },
  callNow: {
    heading: "Call now for water pressure in Renton",
    paragraphs: ["If water pressure clues are stacking up in Renton, call Private I Plumbing. Tell us what you are seeing — we will investigate the evidence and move the case toward a clear fix."],
    image: "/images/services/pressure-reducing-valves.jpg",
    imageAlt: "Water pressure service call in Renton",
  },
  ourServiceArea: {
    eyebrow: "Our service area",
    heading: "Water pressure in Renton & nearby",
    paragraphs: ["We take water pressure cases for Renton homes as part of Seattle & the Pacific Northwest. Same jurisdiction, same evidence-first method — local context without shortcut diagnosis."],
  },
  whyChooseUsSummary: {
    heading: "Why choose us for water pressure in Renton",
    paragraphs: ["Private I Plumbing investigates water pressure problems in Renton before the wrench turns. Evidence first, then diagnosis, then the fix — so Renton homes get a clear cause and a repair that holds."],
    image: "/images/services/main-water-shutoff-replacement.jpg",
    imageAlt: "Why choose Private I Plumbing for water pressure in Renton",
  },
  ctaPrimary: {
    eyebrow: "Open the file",
    heading: "Need water pressure help in Renton?",
    text: "Tell us what you are seeing. We will investigate water pressure issues for Renton households and recommend the right fix.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(425) 220-9489",
    secondaryHref: "tel:+14252209489",
  },
  ctaSecondary: {
    eyebrow: "Direct line",
    heading: "Ready to close the Renton case?",
    text: "Request service or call. We take water pressure cases across Seattle & the Pacific Northwest, including Renton.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(425) 220-9489",
    secondaryHref: "tel:+14252209489",
  },
  nearbyEyebrow: "Same case · other jurisdictions",
  nearbyTitle: "Water pressure nearby",
  backLabel: "← All water pressure areas",
  metaTitle: "Water pressure in Renton",
  metaDescription: "Water pressure in Renton. High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source. Renton homes dealing wit",
};
