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

/** Page copy for `/services/expansion-tanks/[area]` */
export const expansionTanksPages: Record<string, ServiceAreaPageContent> = {
  "expansion-tanks/arlington": arlington,
  "expansion-tanks/bellevue": bellevue,
  "expansion-tanks/bothell": bothell,
  "expansion-tanks/edmonds": edmonds,
  "expansion-tanks/everett": everett,
  "expansion-tanks/issaquah": issaquah,
  "expansion-tanks/kenmore": kenmore,
  "expansion-tanks/kirkland": kirkland,
  "expansion-tanks/lake-forest-park": lakeForestPark,
  "expansion-tanks/lynnwood": lynnwood,
  "expansion-tanks/marysville": marysville,
  "expansion-tanks/mercer-island": mercerIsland,
  "expansion-tanks/mill-creek": millCreek,
  "expansion-tanks/monroe": monroe,
  "expansion-tanks/mountlake-terrace": mountlakeTerrace,
  "expansion-tanks/mukilteo": mukilteo,
  "expansion-tanks/newcastle": newcastle,
  "expansion-tanks/redmond": redmond,
  "expansion-tanks/sammamish": sammamish,
  "expansion-tanks/seattle": seattle,
  "expansion-tanks/shoreline": shoreline,
  "expansion-tanks/snohomish": snohomish,
  "expansion-tanks/woodinville": woodinville,
};
