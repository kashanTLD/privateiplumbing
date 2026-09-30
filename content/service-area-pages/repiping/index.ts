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

/** Page copy for `/services/repiping/[area]` */
export const repipingPages: Record<string, ServiceAreaPageContent> = {
  "repiping/seattle": seattle,
  "repiping/bellevue": bellevue,
  "repiping/kirkland": kirkland,
  "repiping/redmond": redmond,
  "repiping/renton": renton,
  "repiping/tacoma": tacoma,
  "repiping/everett": everett,
  "repiping/eastside": eastside,
  "repiping/south-king": southKing,
  "repiping/north-king": northKing,
};
