export const site = {
  name: "Private I Plumbing",
  slogan: "Professional Plumbing Services | Private I Plumbing",
  phoneDisplay: "(206) 555-0134",
  phoneHref: "tel:+12065550134",
  phoneE164: "+12065550134",
  phoneNote: "Placeholder number",
  serviceArea: "Seattle & the Pacific Northwest",
  requestLabel: "Request Service",
  /** Canonical site origin. Override with NEXT_PUBLIC_SITE_URL in production. */
  url: "https://privateiplumbing.com",
  locale: "en_US",
  description:
    "Private I Plumbing provides professional plumbing repairs, drain cleaning, water heater services, leak detection, fixture installation, and emergency plumbing solutions. Call today for fast, dependable service.",
  keywords: [
    "Private I Plumbing",
    "Plumber Near Me",
    "Plumbing Contractor",
    "Emergency Plumber",
    "drain Cleaning",
    "Water Heater Repair",
    "Water Heater Installation",
    "Pipe Repair",
    "Faucet Repair",
  ],
  logo: "/images/logo.webp",
  themeColor: "#090909",
  backgroundColor: "#090909",
  /** Primary base of operations — Seattle metro HQ. */
  location: {
    name: "Private I Plumbing · HQ",
    lat: 47.6062,
    lng: -122.3321,
    streetAddress: "Seattle",
    addressLocality: "Seattle",
    addressRegion: "WA",
    postalCode: "98101",
    addressCountry: "US",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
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
    image: "/images/services/hidden-leaks.jpg",
  },
  {
    step: "02",
    label: "Investigation",
    text: "We trace the signs back through the system to find where the problem started. The visible symptom is only part of the case. The cause is what matters.",
    image: "/images/services/water-pressure.jpg",
  },
  {
    step: "03",
    label: "Diagnosis",
    text: "Once the evidence points to the source, we identify the problem and explain what is happening. No guessing. No treating the symptom without understanding the cause.",
    image: "/images/services/valves.jpg",
  },
  {
    step: "04",
    label: "Solution",
    text: "With the cause identified, the appropriate repair or replacement is completed correctly. The goal is simple: solve the problem and leave the plumbing in proper working order.",
    image: "/images/services/water-heaters.jpg",
  },
] as const;
