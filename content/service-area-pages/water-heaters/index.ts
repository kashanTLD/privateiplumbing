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

/** Page copy for `/services/water-heaters/[area]` */
export const waterHeatersPages: Record<string, ServiceAreaPageContent> = {
  "water-heaters/seattle": seattle,
  "water-heaters/bellevue": bellevue,
  "water-heaters/kirkland": kirkland,
  "water-heaters/redmond": redmond,
  "water-heaters/renton": renton,
  "water-heaters/tacoma": tacoma,
  "water-heaters/everett": everett,
  "water-heaters/eastside": eastside,
  "water-heaters/south-king": southKing,
  "water-heaters/north-king": northKing,
};
