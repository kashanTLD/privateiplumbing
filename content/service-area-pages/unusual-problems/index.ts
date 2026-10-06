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

/** Page copy for `/services/unusual-problems/[area]` */
export const unusualProblemsPages: Record<string, ServiceAreaPageContent> = {
  "unusual-problems/arlington": arlington,
  "unusual-problems/bellevue": bellevue,
  "unusual-problems/bothell": bothell,
  "unusual-problems/edmonds": edmonds,
  "unusual-problems/everett": everett,
  "unusual-problems/issaquah": issaquah,
  "unusual-problems/kenmore": kenmore,
  "unusual-problems/kirkland": kirkland,
  "unusual-problems/lake-forest-park": lakeForestPark,
  "unusual-problems/lynnwood": lynnwood,
  "unusual-problems/marysville": marysville,
  "unusual-problems/mercer-island": mercerIsland,
  "unusual-problems/mill-creek": millCreek,
  "unusual-problems/monroe": monroe,
  "unusual-problems/mountlake-terrace": mountlakeTerrace,
  "unusual-problems/mukilteo": mukilteo,
  "unusual-problems/newcastle": newcastle,
  "unusual-problems/redmond": redmond,
  "unusual-problems/sammamish": sammamish,
  "unusual-problems/seattle": seattle,
  "unusual-problems/shoreline": shoreline,
  "unusual-problems/snohomish": snohomish,
  "unusual-problems/woodinville": woodinville,
};
