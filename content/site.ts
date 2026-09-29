export const site = {
  name: "Private I Plumbing",
  slogan: "Every Leak Tells a Story.",
  phoneDisplay: "(206) 555-0134",
  phoneHref: "tel:+12065550134",
  phoneNote: "Placeholder number",
  serviceArea: "Seattle & the Pacific Northwest",
  requestLabel: "Request Service",
} as const;

export const nav = [
  { href: "/#method", label: "Method" },
  { href: "/#services", label: "Services" },
  { href: "/#cases", label: "Cases" },
  { href: "/#areas", label: "Areas" },
  { href: "/#contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/#about", label: "About" },
  { href: "/#why", label: "Why us" },
  { href: "/#details", label: "Details" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#testimonials", label: "Witnesses" },
] as const;

export const method = [
  {
    step: "01",
    label: "Evidence",
    text: "Water where it should not be. Corrosion on a fitting. A sudden change in pressure. A water heater that stops keeping up. Every sign can tell us something about what is happening inside your plumbing system.",
  },
  {
    step: "02",
    label: "Investigation",
    text: "We trace the signs back through the system to find where the problem started. The visible symptom is only part of the case. The cause is what matters.",
  },
  {
    step: "03",
    label: "Diagnosis",
    text: "Once the evidence points to the source, we identify the problem and explain what is happening. No guessing. No treating the symptom without understanding the cause.",
  },
  {
    step: "04",
    label: "Solution",
    text: "With the cause identified, the appropriate repair or replacement is completed correctly. The goal is simple: solve the problem and leave the plumbing in proper working order.",
  },
] as const;
