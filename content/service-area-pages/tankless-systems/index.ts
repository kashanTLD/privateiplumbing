import type { ServiceAreaPageContent } from "@/lib/types";
import { page as arlington } from "./arlington";
import { page as bellevue } from "./bellevue";
import { page as bothell } from "./bothell";
import { page as edmonds } from "./edmonds";
import { page as everett } from "./everett";
import { page as issaquah } from "./issaquah";
import { page as kenmore } from "./kenmore";
import { page as kirkland } from "./kirkland";
import { page as lakeForestPark } from "./lake-forest-park";
import { page as lynnwood } from "./lynnwood";
import { page as marysville } from "./marysville";
import { page as mercerIsland } from "./mercer-island";
import { page as millCreek } from "./mill-creek";
import { page as monroe } from "./monroe";
import { page as mountlakeTerrace } from "./mountlake-terrace";
import { page as mukilteo } from "./mukilteo";
import { page as newcastle } from "./newcastle";
import { page as redmond } from "./redmond";
import { page as sammamish } from "./sammamish";
import { page as seattle } from "./seattle";
import { page as shoreline } from "./shoreline";
import { page as snohomish } from "./snohomish";
import { page as woodinville } from "./woodinville";

/** Page copy for `/services/tankless-systems/[area]` */
export const tanklessSystemsPages: Record<string, ServiceAreaPageContent> = {
  "tankless-systems/arlington": arlington,
  "tankless-systems/bellevue": bellevue,
  "tankless-systems/bothell": bothell,
  "tankless-systems/edmonds": edmonds,
  "tankless-systems/everett": everett,
  "tankless-systems/issaquah": issaquah,
  "tankless-systems/kenmore": kenmore,
  "tankless-systems/kirkland": kirkland,
  "tankless-systems/lake-forest-park": lakeForestPark,
  "tankless-systems/lynnwood": lynnwood,
  "tankless-systems/marysville": marysville,
  "tankless-systems/mercer-island": mercerIsland,
  "tankless-systems/mill-creek": millCreek,
  "tankless-systems/monroe": monroe,
  "tankless-systems/mountlake-terrace": mountlakeTerrace,
  "tankless-systems/mukilteo": mukilteo,
  "tankless-systems/newcastle": newcastle,
  "tankless-systems/redmond": redmond,
  "tankless-systems/sammamish": sammamish,
  "tankless-systems/seattle": seattle,
  "tankless-systems/shoreline": shoreline,
  "tankless-systems/snohomish": snohomish,
  "tankless-systems/woodinville": woodinville,
};
