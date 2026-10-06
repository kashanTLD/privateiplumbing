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

/** Page copy for `/services/water-heaters/[area]` */
export const waterHeatersPages: Record<string, ServiceAreaPageContent> = {
  "water-heaters/arlington": arlington,
  "water-heaters/bellevue": bellevue,
  "water-heaters/bothell": bothell,
  "water-heaters/edmonds": edmonds,
  "water-heaters/everett": everett,
  "water-heaters/issaquah": issaquah,
  "water-heaters/kenmore": kenmore,
  "water-heaters/kirkland": kirkland,
  "water-heaters/lake-forest-park": lakeForestPark,
  "water-heaters/lynnwood": lynnwood,
  "water-heaters/marysville": marysville,
  "water-heaters/mercer-island": mercerIsland,
  "water-heaters/mill-creek": millCreek,
  "water-heaters/monroe": monroe,
  "water-heaters/mountlake-terrace": mountlakeTerrace,
  "water-heaters/mukilteo": mukilteo,
  "water-heaters/newcastle": newcastle,
  "water-heaters/redmond": redmond,
  "water-heaters/sammamish": sammamish,
  "water-heaters/seattle": seattle,
  "water-heaters/shoreline": shoreline,
  "water-heaters/snohomish": snohomish,
  "water-heaters/woodinville": woodinville,
};
