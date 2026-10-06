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

/** Page copy for `/services/code-corrections/[area]` */
export const codeCorrectionsPages: Record<string, ServiceAreaPageContent> = {
  "code-corrections/arlington": arlington,
  "code-corrections/bellevue": bellevue,
  "code-corrections/bothell": bothell,
  "code-corrections/edmonds": edmonds,
  "code-corrections/everett": everett,
  "code-corrections/issaquah": issaquah,
  "code-corrections/kenmore": kenmore,
  "code-corrections/kirkland": kirkland,
  "code-corrections/lake-forest-park": lakeForestPark,
  "code-corrections/lynnwood": lynnwood,
  "code-corrections/marysville": marysville,
  "code-corrections/mercer-island": mercerIsland,
  "code-corrections/mill-creek": millCreek,
  "code-corrections/monroe": monroe,
  "code-corrections/mountlake-terrace": mountlakeTerrace,
  "code-corrections/mukilteo": mukilteo,
  "code-corrections/newcastle": newcastle,
  "code-corrections/redmond": redmond,
  "code-corrections/sammamish": sammamish,
  "code-corrections/seattle": seattle,
  "code-corrections/shoreline": shoreline,
  "code-corrections/snohomish": snohomish,
  "code-corrections/woodinville": woodinville,
};
