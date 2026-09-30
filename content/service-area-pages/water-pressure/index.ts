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

/** Page copy for `/services/water-pressure/[area]` */
export const waterPressurePages: Record<string, ServiceAreaPageContent> = {
  "water-pressure/seattle": seattle,
  "water-pressure/bellevue": bellevue,
  "water-pressure/kirkland": kirkland,
  "water-pressure/redmond": redmond,
  "water-pressure/renton": renton,
  "water-pressure/tacoma": tacoma,
  "water-pressure/everett": everett,
  "water-pressure/eastside": eastside,
  "water-pressure/south-king": southKing,
  "water-pressure/north-king": northKing,
};
