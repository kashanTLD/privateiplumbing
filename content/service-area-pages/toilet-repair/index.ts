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

/** Page copy for `/services/toilet-repair/[area]` */
export const toiletRepairPages: Record<string, ServiceAreaPageContent> = {
  "toilet-repair/arlington": arlington,
  "toilet-repair/bellevue": bellevue,
  "toilet-repair/bothell": bothell,
  "toilet-repair/edmonds": edmonds,
  "toilet-repair/everett": everett,
  "toilet-repair/issaquah": issaquah,
  "toilet-repair/kenmore": kenmore,
  "toilet-repair/kirkland": kirkland,
  "toilet-repair/lake-forest-park": lakeForestPark,
  "toilet-repair/lynnwood": lynnwood,
  "toilet-repair/marysville": marysville,
  "toilet-repair/mercer-island": mercerIsland,
  "toilet-repair/mill-creek": millCreek,
  "toilet-repair/monroe": monroe,
  "toilet-repair/mountlake-terrace": mountlakeTerrace,
  "toilet-repair/mukilteo": mukilteo,
  "toilet-repair/newcastle": newcastle,
  "toilet-repair/redmond": redmond,
  "toilet-repair/sammamish": sammamish,
  "toilet-repair/seattle": seattle,
  "toilet-repair/shoreline": shoreline,
  "toilet-repair/snohomish": snohomish,
  "toilet-repair/woodinville": woodinville,
};
