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

/** Page copy for `/services/unusual-problems/[area]` */
export const unusualProblemsPages: Record<string, ServiceAreaPageContent> = {
  "unusual-problems/seattle": seattle,
  "unusual-problems/bellevue": bellevue,
  "unusual-problems/kirkland": kirkland,
  "unusual-problems/redmond": redmond,
  "unusual-problems/renton": renton,
  "unusual-problems/tacoma": tacoma,
  "unusual-problems/everett": everett,
  "unusual-problems/eastside": eastside,
  "unusual-problems/south-king": southKing,
  "unusual-problems/north-king": northKing,
};
