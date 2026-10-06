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

/** Page copy for `/services/water-service-replacement/[area]` */
export const waterServiceReplacementPages: Record<string, ServiceAreaPageContent> = {
  "water-service-replacement/arlington": arlington,
  "water-service-replacement/bellevue": bellevue,
  "water-service-replacement/bothell": bothell,
  "water-service-replacement/edmonds": edmonds,
  "water-service-replacement/everett": everett,
  "water-service-replacement/issaquah": issaquah,
  "water-service-replacement/kenmore": kenmore,
  "water-service-replacement/kirkland": kirkland,
  "water-service-replacement/lake-forest-park": lakeForestPark,
  "water-service-replacement/lynnwood": lynnwood,
  "water-service-replacement/marysville": marysville,
  "water-service-replacement/mercer-island": mercerIsland,
  "water-service-replacement/mill-creek": millCreek,
  "water-service-replacement/monroe": monroe,
  "water-service-replacement/mountlake-terrace": mountlakeTerrace,
  "water-service-replacement/mukilteo": mukilteo,
  "water-service-replacement/newcastle": newcastle,
  "water-service-replacement/redmond": redmond,
  "water-service-replacement/sammamish": sammamish,
  "water-service-replacement/seattle": seattle,
  "water-service-replacement/shoreline": shoreline,
  "water-service-replacement/snohomish": snohomish,
  "water-service-replacement/woodinville": woodinville,
};
