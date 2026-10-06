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

/** Page copy for `/services/gas-piping/[area]` */
export const gasPipingPages: Record<string, ServiceAreaPageContent> = {
  "gas-piping/arlington": arlington,
  "gas-piping/bellevue": bellevue,
  "gas-piping/bothell": bothell,
  "gas-piping/edmonds": edmonds,
  "gas-piping/everett": everett,
  "gas-piping/issaquah": issaquah,
  "gas-piping/kenmore": kenmore,
  "gas-piping/kirkland": kirkland,
  "gas-piping/lake-forest-park": lakeForestPark,
  "gas-piping/lynnwood": lynnwood,
  "gas-piping/marysville": marysville,
  "gas-piping/mercer-island": mercerIsland,
  "gas-piping/mill-creek": millCreek,
  "gas-piping/monroe": monroe,
  "gas-piping/mountlake-terrace": mountlakeTerrace,
  "gas-piping/mukilteo": mukilteo,
  "gas-piping/newcastle": newcastle,
  "gas-piping/redmond": redmond,
  "gas-piping/sammamish": sammamish,
  "gas-piping/seattle": seattle,
  "gas-piping/shoreline": shoreline,
  "gas-piping/snohomish": snohomish,
  "gas-piping/woodinville": woodinville,
};
