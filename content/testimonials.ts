import type { Testimonial } from "@/lib/types";

export const testimonials = {
  eyebrow: "Witness statements",
  title: "What they saw",
  lede: "Sample debriefs until real reviews are filed. Replace with Google reviews or completed case quotes.",
  statements: [
    {
      id: "01",
      quote:
        "They did not guess at the wet floor. They found the heater base, showed us the corrosion, and replaced it cleanly.",
      name: "M. Harlan",
      city: "Seattle",
      service: "Water heater",
      placeholder: true,
    },
    {
      id: "02",
      quote:
        "Pressure had been fading for months. Private I traced it to the service line — not the fixtures we were blaming.",
      name: "J. Okada",
      city: "Bellevue",
      service: "Water pressure",
      placeholder: true,
    },
    {
      id: "03",
      quote:
        "Unusual drain backup. They opened the case, followed the evidence, and left us with a clear write-up of the fix.",
      name: "S. Brennan",
      city: "Kirkland",
      service: "Drains",
      placeholder: true,
    },
  ] satisfies Testimonial[],
} as const;
