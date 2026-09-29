import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    name: "Water heaters",
    summary:
      "Leaking tanks, failing components, aging units, and heaters that no longer deliver the hot water your home needs.",
    image: "/images/services/water-heaters.jpg",
  },
  {
    name: "Hidden leaks",
    summary:
      "Water can travel away from its source before it becomes visible. We investigate the signs and trace the leak back to where the case began.",
    image: "/images/services/hidden-leaks.jpg",
  },
  {
    name: "Water service",
    summary:
      "The line connecting the meter to your home can fail, leak, or restrict flow. We investigate the service line when the evidence points beyond the fixtures.",
    image: "/images/services/water-service.jpg",
  },
  {
    name: "Water pressure",
    summary:
      "High or low water pressure is a clue, not always the cause. We trace the pressure problem back to its source.",
    caseTitle: "The Case of the Disappearing Water Pressure",
    image: "/images/services/water-pressure.jpg",
  },
  {
    name: "Repiping",
    summary:
      "Sometimes the problem is not one fixture or one connection. When the piping itself has become the issue, we investigate the condition of the system and determine the appropriate path forward.",
    image: "/images/services/repipes.jpg",
  },
  {
    name: "Valves",
    summary:
      "A valve that leaks, sticks, or fails to shut off can create a larger plumbing problem. We identify the failure and address the source.",
    image: "/images/services/valves.jpg",
  },
  {
    name: "Drains",
    summary:
      "Slow drains and recurring backups leave clues. We investigate what is affecting the drainage system rather than simply treating the symptom.",
    image: "/images/services/drains.jpg",
  },
  {
    name: "Tankless systems",
    summary:
      "Scale, fault codes, poor performance, and systems that stop delivering reliable hot water can all point to an underlying issue.",
    image: "/images/services/tankless-systems.jpg",
  },
  {
    name: "Gas piping",
    summary:
      "New gas lines, corrections, and related plumbing work completed according to the requirements of the job.",
    image: "/images/services/gas-piping.jpg",
  },
  {
    name: "Code corrections",
    summary:
      "When existing plumbing does not meet current requirements, we identify what needs to be corrected and bring the affected work up to code.",
    image: "/images/services/code-corrections.jpg",
  },
  {
    name: "Unusual problems",
    summary:
      "Not every plumbing problem follows a familiar pattern. When the symptoms do not match a standard failure, we investigate the case from the evidence up.",
    image: "/images/services/unusual-problems.jpg",
  },
];

export const closingService: Service = {
  name: "Tell us what you are seeing",
  summary:
    "If the problem does not match anything on this rail, it is still a case we can open.",
  image: "/images/services/not-listed.jpg",
};
