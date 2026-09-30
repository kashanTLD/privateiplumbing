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

/** Page copy for `/services/hidden-leaks/[area]` */
export const hiddenLeaksPages: Record<string, ServiceAreaPageContent> = {
  "hidden-leaks/seattle": seattle,
  "hidden-leaks/bellevue": bellevue,
  "hidden-leaks/kirkland": kirkland,
  "hidden-leaks/redmond": redmond,
  "hidden-leaks/renton": renton,
  "hidden-leaks/tacoma": tacoma,
  "hidden-leaks/everett": everett,
  "hidden-leaks/eastside": eastside,
  "hidden-leaks/south-king": southKing,
  "hidden-leaks/north-king": northKing,
};
