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

/** Page copy for `/services/repiping/[area]` */
export const repipingPages: Record<string, ServiceAreaPageContent> = {
  "repiping/arlington": arlington,
  "repiping/bellevue": bellevue,
  "repiping/bothell": bothell,
  "repiping/edmonds": edmonds,
  "repiping/everett": everett,
  "repiping/issaquah": issaquah,
  "repiping/kenmore": kenmore,
  "repiping/kirkland": kirkland,
  "repiping/lake-forest-park": lakeForestPark,
  "repiping/lynnwood": lynnwood,
  "repiping/marysville": marysville,
  "repiping/mercer-island": mercerIsland,
  "repiping/mill-creek": millCreek,
  "repiping/monroe": monroe,
  "repiping/mountlake-terrace": mountlakeTerrace,
  "repiping/mukilteo": mukilteo,
  "repiping/newcastle": newcastle,
  "repiping/redmond": redmond,
  "repiping/sammamish": sammamish,
  "repiping/seattle": seattle,
  "repiping/shoreline": shoreline,
  "repiping/snohomish": snohomish,
  "repiping/woodinville": woodinville,
};
