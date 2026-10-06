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

/** Page copy for `/services/drains/[area]` */
export const drainsPages: Record<string, ServiceAreaPageContent> = {
  "drains/arlington": arlington,
  "drains/bellevue": bellevue,
  "drains/bothell": bothell,
  "drains/edmonds": edmonds,
  "drains/everett": everett,
  "drains/issaquah": issaquah,
  "drains/kenmore": kenmore,
  "drains/kirkland": kirkland,
  "drains/lake-forest-park": lakeForestPark,
  "drains/lynnwood": lynnwood,
  "drains/marysville": marysville,
  "drains/mercer-island": mercerIsland,
  "drains/mill-creek": millCreek,
  "drains/monroe": monroe,
  "drains/mountlake-terrace": mountlakeTerrace,
  "drains/mukilteo": mukilteo,
  "drains/newcastle": newcastle,
  "drains/redmond": redmond,
  "drains/sammamish": sammamish,
  "drains/seattle": seattle,
  "drains/shoreline": shoreline,
  "drains/snohomish": snohomish,
  "drains/woodinville": woodinville,
};
