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

/** Page copy for `/services/tankless-systems/[area]` */
export const tanklessSystemsPages: Record<string, ServiceAreaPageContent> = {
  "tankless-systems/seattle": seattle,
  "tankless-systems/bellevue": bellevue,
  "tankless-systems/kirkland": kirkland,
  "tankless-systems/redmond": redmond,
  "tankless-systems/renton": renton,
  "tankless-systems/tacoma": tacoma,
  "tankless-systems/everett": everett,
  "tankless-systems/eastside": eastside,
  "tankless-systems/south-king": southKing,
  "tankless-systems/north-king": northKing,
};
