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

/** Page copy for `/services/leak-detection-diagnostics/[area]` */
export const leakDetectionDiagnosticsPages: Record<string, ServiceAreaPageContent> = {
  "leak-detection-diagnostics/arlington": arlington,
  "leak-detection-diagnostics/bellevue": bellevue,
  "leak-detection-diagnostics/bothell": bothell,
  "leak-detection-diagnostics/edmonds": edmonds,
  "leak-detection-diagnostics/everett": everett,
  "leak-detection-diagnostics/issaquah": issaquah,
  "leak-detection-diagnostics/kenmore": kenmore,
  "leak-detection-diagnostics/kirkland": kirkland,
  "leak-detection-diagnostics/lake-forest-park": lakeForestPark,
  "leak-detection-diagnostics/lynnwood": lynnwood,
  "leak-detection-diagnostics/marysville": marysville,
  "leak-detection-diagnostics/mercer-island": mercerIsland,
  "leak-detection-diagnostics/mill-creek": millCreek,
  "leak-detection-diagnostics/monroe": monroe,
  "leak-detection-diagnostics/mountlake-terrace": mountlakeTerrace,
  "leak-detection-diagnostics/mukilteo": mukilteo,
  "leak-detection-diagnostics/newcastle": newcastle,
  "leak-detection-diagnostics/redmond": redmond,
  "leak-detection-diagnostics/sammamish": sammamish,
  "leak-detection-diagnostics/seattle": seattle,
  "leak-detection-diagnostics/shoreline": shoreline,
  "leak-detection-diagnostics/snohomish": snohomish,
  "leak-detection-diagnostics/woodinville": woodinville,
};
