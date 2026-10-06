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

/** Page copy for `/services/water-service-repair/[area]` */
export const waterServiceRepairPages: Record<string, ServiceAreaPageContent> = {
  "water-service-repair/arlington": arlington,
  "water-service-repair/bellevue": bellevue,
  "water-service-repair/bothell": bothell,
  "water-service-repair/edmonds": edmonds,
  "water-service-repair/everett": everett,
  "water-service-repair/issaquah": issaquah,
  "water-service-repair/kenmore": kenmore,
  "water-service-repair/kirkland": kirkland,
  "water-service-repair/lake-forest-park": lakeForestPark,
  "water-service-repair/lynnwood": lynnwood,
  "water-service-repair/marysville": marysville,
  "water-service-repair/mercer-island": mercerIsland,
  "water-service-repair/mill-creek": millCreek,
  "water-service-repair/monroe": monroe,
  "water-service-repair/mountlake-terrace": mountlakeTerrace,
  "water-service-repair/mukilteo": mukilteo,
  "water-service-repair/newcastle": newcastle,
  "water-service-repair/redmond": redmond,
  "water-service-repair/sammamish": sammamish,
  "water-service-repair/seattle": seattle,
  "water-service-repair/shoreline": shoreline,
  "water-service-repair/snohomish": snohomish,
  "water-service-repair/woodinville": woodinville,
};
