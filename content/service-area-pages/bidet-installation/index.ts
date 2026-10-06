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

/** Page copy for `/services/bidet-installation/[area]` */
export const bidetInstallationPages: Record<string, ServiceAreaPageContent> = {
  "bidet-installation/arlington": arlington,
  "bidet-installation/bellevue": bellevue,
  "bidet-installation/bothell": bothell,
  "bidet-installation/edmonds": edmonds,
  "bidet-installation/everett": everett,
  "bidet-installation/issaquah": issaquah,
  "bidet-installation/kenmore": kenmore,
  "bidet-installation/kirkland": kirkland,
  "bidet-installation/lake-forest-park": lakeForestPark,
  "bidet-installation/lynnwood": lynnwood,
  "bidet-installation/marysville": marysville,
  "bidet-installation/mercer-island": mercerIsland,
  "bidet-installation/mill-creek": millCreek,
  "bidet-installation/monroe": monroe,
  "bidet-installation/mountlake-terrace": mountlakeTerrace,
  "bidet-installation/mukilteo": mukilteo,
  "bidet-installation/newcastle": newcastle,
  "bidet-installation/redmond": redmond,
  "bidet-installation/sammamish": sammamish,
  "bidet-installation/seattle": seattle,
  "bidet-installation/shoreline": shoreline,
  "bidet-installation/snohomish": snohomish,
  "bidet-installation/woodinville": woodinville,
};
