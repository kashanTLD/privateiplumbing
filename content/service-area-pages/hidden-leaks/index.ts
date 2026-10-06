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

/** Page copy for `/services/hidden-leaks/[area]` */
export const hiddenLeaksPages: Record<string, ServiceAreaPageContent> = {
  "hidden-leaks/arlington": arlington,
  "hidden-leaks/bellevue": bellevue,
  "hidden-leaks/bothell": bothell,
  "hidden-leaks/edmonds": edmonds,
  "hidden-leaks/everett": everett,
  "hidden-leaks/issaquah": issaquah,
  "hidden-leaks/kenmore": kenmore,
  "hidden-leaks/kirkland": kirkland,
  "hidden-leaks/lake-forest-park": lakeForestPark,
  "hidden-leaks/lynnwood": lynnwood,
  "hidden-leaks/marysville": marysville,
  "hidden-leaks/mercer-island": mercerIsland,
  "hidden-leaks/mill-creek": millCreek,
  "hidden-leaks/monroe": monroe,
  "hidden-leaks/mountlake-terrace": mountlakeTerrace,
  "hidden-leaks/mukilteo": mukilteo,
  "hidden-leaks/newcastle": newcastle,
  "hidden-leaks/redmond": redmond,
  "hidden-leaks/sammamish": sammamish,
  "hidden-leaks/seattle": seattle,
  "hidden-leaks/shoreline": shoreline,
  "hidden-leaks/snohomish": snohomish,
  "hidden-leaks/woodinville": woodinville,
};
