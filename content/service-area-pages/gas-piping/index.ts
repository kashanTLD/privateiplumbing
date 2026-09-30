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

/** Page copy for `/services/gas-piping/[area]` */
export const gasPipingPages: Record<string, ServiceAreaPageContent> = {
  "gas-piping/seattle": seattle,
  "gas-piping/bellevue": bellevue,
  "gas-piping/kirkland": kirkland,
  "gas-piping/redmond": redmond,
  "gas-piping/renton": renton,
  "gas-piping/tacoma": tacoma,
  "gas-piping/everett": everett,
  "gas-piping/eastside": eastside,
  "gas-piping/south-king": southKing,
  "gas-piping/north-king": northKing,
};
