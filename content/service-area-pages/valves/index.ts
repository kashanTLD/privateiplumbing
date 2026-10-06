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

/** Page copy for `/services/valves/[area]` */
export const valvesPages: Record<string, ServiceAreaPageContent> = {
  "valves/arlington": arlington,
  "valves/bellevue": bellevue,
  "valves/bothell": bothell,
  "valves/edmonds": edmonds,
  "valves/everett": everett,
  "valves/issaquah": issaquah,
  "valves/kenmore": kenmore,
  "valves/kirkland": kirkland,
  "valves/lake-forest-park": lakeForestPark,
  "valves/lynnwood": lynnwood,
  "valves/marysville": marysville,
  "valves/mercer-island": mercerIsland,
  "valves/mill-creek": millCreek,
  "valves/monroe": monroe,
  "valves/mountlake-terrace": mountlakeTerrace,
  "valves/mukilteo": mukilteo,
  "valves/newcastle": newcastle,
  "valves/redmond": redmond,
  "valves/sammamish": sammamish,
  "valves/seattle": seattle,
  "valves/shoreline": shoreline,
  "valves/snohomish": snohomish,
  "valves/woodinville": woodinville,
};
