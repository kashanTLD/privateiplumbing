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

/** Page copy for `/services/drain-cleaning/[area]` */
export const drainCleaningPages: Record<string, ServiceAreaPageContent> = {
  "drain-cleaning/arlington": arlington,
  "drain-cleaning/bellevue": bellevue,
  "drain-cleaning/bothell": bothell,
  "drain-cleaning/edmonds": edmonds,
  "drain-cleaning/everett": everett,
  "drain-cleaning/issaquah": issaquah,
  "drain-cleaning/kenmore": kenmore,
  "drain-cleaning/kirkland": kirkland,
  "drain-cleaning/lake-forest-park": lakeForestPark,
  "drain-cleaning/lynnwood": lynnwood,
  "drain-cleaning/marysville": marysville,
  "drain-cleaning/mercer-island": mercerIsland,
  "drain-cleaning/mill-creek": millCreek,
  "drain-cleaning/monroe": monroe,
  "drain-cleaning/mountlake-terrace": mountlakeTerrace,
  "drain-cleaning/mukilteo": mukilteo,
  "drain-cleaning/newcastle": newcastle,
  "drain-cleaning/redmond": redmond,
  "drain-cleaning/sammamish": sammamish,
  "drain-cleaning/seattle": seattle,
  "drain-cleaning/shoreline": shoreline,
  "drain-cleaning/snohomish": snohomish,
  "drain-cleaning/woodinville": woodinville,
};
