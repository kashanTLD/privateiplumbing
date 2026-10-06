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

/** Page copy for `/services/hydro-jetting/[area]` */
export const hydroJettingPages: Record<string, ServiceAreaPageContent> = {
  "hydro-jetting/arlington": arlington,
  "hydro-jetting/bellevue": bellevue,
  "hydro-jetting/bothell": bothell,
  "hydro-jetting/edmonds": edmonds,
  "hydro-jetting/everett": everett,
  "hydro-jetting/issaquah": issaquah,
  "hydro-jetting/kenmore": kenmore,
  "hydro-jetting/kirkland": kirkland,
  "hydro-jetting/lake-forest-park": lakeForestPark,
  "hydro-jetting/lynnwood": lynnwood,
  "hydro-jetting/marysville": marysville,
  "hydro-jetting/mercer-island": mercerIsland,
  "hydro-jetting/mill-creek": millCreek,
  "hydro-jetting/monroe": monroe,
  "hydro-jetting/mountlake-terrace": mountlakeTerrace,
  "hydro-jetting/mukilteo": mukilteo,
  "hydro-jetting/newcastle": newcastle,
  "hydro-jetting/redmond": redmond,
  "hydro-jetting/sammamish": sammamish,
  "hydro-jetting/seattle": seattle,
  "hydro-jetting/shoreline": shoreline,
  "hydro-jetting/snohomish": snohomish,
  "hydro-jetting/woodinville": woodinville,
};
