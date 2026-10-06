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

/** Page copy for `/services/water-pressure/[area]` */
export const waterPressurePages: Record<string, ServiceAreaPageContent> = {
  "water-pressure/arlington": arlington,
  "water-pressure/bellevue": bellevue,
  "water-pressure/bothell": bothell,
  "water-pressure/edmonds": edmonds,
  "water-pressure/everett": everett,
  "water-pressure/issaquah": issaquah,
  "water-pressure/kenmore": kenmore,
  "water-pressure/kirkland": kirkland,
  "water-pressure/lake-forest-park": lakeForestPark,
  "water-pressure/lynnwood": lynnwood,
  "water-pressure/marysville": marysville,
  "water-pressure/mercer-island": mercerIsland,
  "water-pressure/mill-creek": millCreek,
  "water-pressure/monroe": monroe,
  "water-pressure/mountlake-terrace": mountlakeTerrace,
  "water-pressure/mukilteo": mukilteo,
  "water-pressure/newcastle": newcastle,
  "water-pressure/redmond": redmond,
  "water-pressure/sammamish": sammamish,
  "water-pressure/seattle": seattle,
  "water-pressure/shoreline": shoreline,
  "water-pressure/snohomish": snohomish,
  "water-pressure/woodinville": woodinville,
};
