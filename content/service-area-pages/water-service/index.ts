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

/** Page copy for `/services/water-service/[area]` */
export const waterServicePages: Record<string, ServiceAreaPageContent> = {
  "water-service/seattle": seattle,
  "water-service/bellevue": bellevue,
  "water-service/kirkland": kirkland,
  "water-service/redmond": redmond,
  "water-service/renton": renton,
  "water-service/tacoma": tacoma,
  "water-service/everett": everett,
  "water-service/eastside": eastside,
  "water-service/south-king": southKing,
  "water-service/north-king": northKing,
};
