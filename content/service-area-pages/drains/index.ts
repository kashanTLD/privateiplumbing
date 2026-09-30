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

/** Page copy for `/services/drains/[area]` */
export const drainsPages: Record<string, ServiceAreaPageContent> = {
  "drains/seattle": seattle,
  "drains/bellevue": bellevue,
  "drains/kirkland": kirkland,
  "drains/redmond": redmond,
  "drains/renton": renton,
  "drains/tacoma": tacoma,
  "drains/everett": everett,
  "drains/eastside": eastside,
  "drains/south-king": southKing,
  "drains/north-king": northKing,
};
