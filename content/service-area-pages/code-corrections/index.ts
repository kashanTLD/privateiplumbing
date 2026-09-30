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

/** Page copy for `/services/code-corrections/[area]` */
export const codeCorrectionsPages: Record<string, ServiceAreaPageContent> = {
  "code-corrections/seattle": seattle,
  "code-corrections/bellevue": bellevue,
  "code-corrections/kirkland": kirkland,
  "code-corrections/redmond": redmond,
  "code-corrections/renton": renton,
  "code-corrections/tacoma": tacoma,
  "code-corrections/everett": everett,
  "code-corrections/eastside": eastside,
  "code-corrections/south-king": southKing,
  "code-corrections/north-king": northKing,
};
