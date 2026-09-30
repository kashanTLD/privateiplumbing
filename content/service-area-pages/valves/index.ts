import type { ServiceAreaPageContent } from "@/lib/types";
import { page as seattle } from "./seattle";
import { page as bellevue } from "./bellevue";
import { page as kirkland } from "./kirkland";
import { page as redmond } from "./redmond";
import { page as renton } from "./renton";
import { page as tacoma } from "./tacoma";
import { page as everett } from "./everett";
import { page as eastside } from "./eastside";
import { page as southKing } from "./south-king";
import { page as northKing } from "./north-king";

/** Page copy for `/services/valves/[area]` */
export const valvesPages: Record<string, ServiceAreaPageContent> = {
  "valves/seattle": seattle,
  "valves/bellevue": bellevue,
  "valves/kirkland": kirkland,
  "valves/redmond": redmond,
  "valves/renton": renton,
  "valves/tacoma": tacoma,
  "valves/everett": everett,
  "valves/eastside": eastside,
  "valves/south-king": southKing,
  "valves/north-king": northKing,
};
