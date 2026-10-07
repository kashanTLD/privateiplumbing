import type { ServiceAreaPageContent } from "@/lib/types";

/** Content for `/services/water-service/north-king` */
export const page: ServiceAreaPageContent = {
  title: "Water service in North King",
  eyebrow: "Open file · North King",
  summary: "The line connecting the meter to your home can fail, leak, or restrict flow. We investigate the service line when the evidence points beyond the fixtures. In North King, that means a local case file — north King County homes with plumbing evidence that needs tracing — leaks, heaters, valves, and more.",
  servingNote: "Serving North King as part of Seattle & the Pacific Northwest.",
  evidenceHeading: "Clues we see in North King",
  evidence: [
    "Sudden loss of water pressure throughout the home",
    "Wet ground between the meter and the house",
    "Repeated unexplained water use",
    "Discolored water after ground disturbance",
    "Age or known material issues on the service line",
  ],
  investigationHeading: "Local case work",
  investigation: "When fixtures and interior piping do not explain the symptoms, we turn attention to the service line — condition, routing, and failure points between the meter and the home. Homes in North King are handled with the same thorough diagnosis — no shortcuts because of zip code.",
  solutionHeading: "Closing the file",
  solution: "Repair or replacement is scoped to the actual failure so the home’s water supply is restored correctly. North King clients get a clear account of what we found and what we fixed.",
  sections: [
    {
      id: "local-file",
      eyebrow: "Local file",
      heading: "Water service across North King",
      paragraphs: [
        "North King is part of our Seattle & the Pacific Northwest jurisdiction. When water service symptoms show up in North King County homes, we open a case the same way we would anywhere else — evidence first, then diagnosis, then the fix.",
        "North King County homes with plumbing evidence that needs tracing — leaks, heaters, valves, and more. That local context helps us ask better questions, but it never replaces a proper investigation of your water service problem.",
      ],
      image: "/images/services/water-service.jpg",
      imageAlt: "Water service work in North King",
    },
    {
      id: "what-to-expect",
      eyebrow: "On site",
      heading: "What to expect for water service in North King",
      paragraphs: [
        "On a North King visit we gather what you have already noticed, inspect the system, and separate symptoms from cause. When fixtures and interior piping do not explain the symptoms, we turn attention to the service line — condition, routing, and failure points between the meter and the home.",
        "You leave with a clear explanation of what the evidence showed and what we recommend next — repair, replacement, or further investigation — before major work begins.",
      ],
      image: "/images/services/water-pressure.jpg",
      imageAlt: "On-site water service investigation in North King",
    },
    {
      id: "how-we-close",
      eyebrow: "Case close",
      heading: "How we close water service cases in North King",
      paragraphs: [
        "Repair or replacement is scoped to the actual failure so the home’s water supply is restored correctly.",
        "For North King County homes, that means a finished repair you can trust and a file you understand — not a quick patch that reopens next month.",
      ],
      image: "/images/services/water-service-repair.jpg",
      imageAlt: "Closing a water service case in North King",
    },
  ],
  faqs: {
    eyebrow: "Local questions",
    title: "Water service FAQs · North King",
    lede: "Straight answers for North King County homes dealing with water service.",
    items: [
      {
        id: "01",
        question: "Do you handle water service in North King?",
        answer: "Yes. North King is inside our service area. We investigate and repair water service for North King County homes across Seattle & the Pacific Northwest.",
      },
      {
        id: "02",
        question: "How fast can you respond in North King?",
        answer: "Urgent water damage and active leaks get priority. Other water service cases in North King are scheduled so we can investigate properly. Tell us what you are seeing when you call.",
      },
      {
        id: "03",
        question: "What should I prepare before the visit?",
        answer: "Note when the symptoms started, which fixtures are affected, and any recent work nearby. For water service, that early evidence helps us work the North King case faster.",
      },
      {
        id: "04",
        question: "Is the approach different from other plumbers?",
        answer: "We diagnose before we repair. In North King, water service calls still follow evidence → investigation → solution — not guess-and-replace.",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "The difference",
    title: "Why open a water service case with us in North King",
    lede: "Don't guess. Investigate. The repair comes after the cause is clear — including for North King County homes.",
    points: [
      {
        step: "01",
        title: "Diagnosis before repair",
        text: "We name the water service problem before the wrench turns. North King homes deserve a clear cause, not a hopeful swap.",
      },
      {
        step: "02",
        title: "Real cause, not guesswork",
        text: "Symptoms are clues. We follow the evidence through your system until the failed part of the water service case is identified.",
      },
      {
        step: "03",
        title: "Documented local work",
        text: "Scope, findings, and the fix — left clear for North King County homes so you know what was found and what was done.",
      },
      {
        step: "04",
        title: "North King residential focus",
        text: "We work North King County homes as part of Seattle & the Pacific Northwest. Residential plumbing, handled like a case file.",
      },
    ],
  },
  callNow: {
    heading: "Call now for water service in North King",
    paragraphs: ["If water service clues are stacking up in North King, call Private I Plumbing. Tell us what you are seeing — we will investigate the evidence and move the case toward a clear fix."],
    image: "/images/services/main-water-shutoff-replacement.jpg",
    imageAlt: "Water service service call in North King",
  },
  ourServiceArea: {
    eyebrow: "Our service area",
    heading: "Water service in North King & nearby",
    paragraphs: ["We take water service cases for North King homes as part of Seattle & the Pacific Northwest. Same jurisdiction, same evidence-first method — local context without shortcut diagnosis."],
  },
  whyChooseUsSummary: {
    heading: "Why choose us for water service in North King",
    paragraphs: ["Private I Plumbing investigates water service problems in North King before the wrench turns. Evidence first, then diagnosis, then the fix — so North King homes get a clear cause and a repair that holds."],
    image: "/images/services/water-service-replacement.jpg",
    imageAlt: "Why choose Private I Plumbing for water service in North King",
  },
  ctaPrimary: {
    eyebrow: "Open the file",
    heading: "Need water service help in North King?",
    text: "Tell us what you are seeing. We will investigate water service issues for North King County homes and recommend the right fix.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(206) 555-0134",
    secondaryHref: "tel:+12065550134",
  },
  ctaSecondary: {
    eyebrow: "Direct line",
    heading: "Ready to close the North King case?",
    text: "Request service or call. We take water service cases across Seattle & the Pacific Northwest, including North King.",
    primaryLabel: "Request Service",
    primaryHref: "/#contact",
    secondaryLabel: "(206) 555-0134",
    secondaryHref: "tel:+12065550134",
  },
  nearbyEyebrow: "Same case · other jurisdictions",
  nearbyTitle: "Water service nearby",
  backLabel: "← All water service areas",
  metaTitle: "Water service in North King",
  metaDescription: "Water service in North King. The line connecting the meter to your home can fail, leak, or restrict flow. We investigate the service line when the evidence poin",
};
