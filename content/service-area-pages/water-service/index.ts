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

/** Page copy for `/services/water-service/[area]` */
export const waterServicePages: Record<string, ServiceAreaPageContent> = {
  "water-service/arlington": arlington,
  "water-service/bellevue": bellevue,
  "water-service/bothell": bothell,
  "water-service/edmonds": edmonds,
  "water-service/everett": everett,
  "water-service/issaquah": issaquah,
  "water-service/kenmore": kenmore,
  "water-service/kirkland": kirkland,
  "water-service/lake-forest-park": lakeForestPark,
  "water-service/lynnwood": lynnwood,
  "water-service/marysville": marysville,
  "water-service/mercer-island": mercerIsland,
  "water-service/mill-creek": millCreek,
  "water-service/monroe": monroe,
  "water-service/mountlake-terrace": mountlakeTerrace,
  "water-service/mukilteo": mukilteo,
  "water-service/newcastle": newcastle,
  "water-service/redmond": redmond,
  "water-service/sammamish": sammamish,
  "water-service/seattle": seattle,
  "water-service/shoreline": shoreline,
  "water-service/snohomish": snohomish,
  "water-service/woodinville": woodinville,
};
