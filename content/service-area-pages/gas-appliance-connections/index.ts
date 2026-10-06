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

/** Page copy for `/services/gas-appliance-connections/[area]` */
export const gasApplianceConnectionsPages: Record<string, ServiceAreaPageContent> = {
  "gas-appliance-connections/arlington": arlington,
  "gas-appliance-connections/bellevue": bellevue,
  "gas-appliance-connections/bothell": bothell,
  "gas-appliance-connections/edmonds": edmonds,
  "gas-appliance-connections/everett": everett,
  "gas-appliance-connections/issaquah": issaquah,
  "gas-appliance-connections/kenmore": kenmore,
  "gas-appliance-connections/kirkland": kirkland,
  "gas-appliance-connections/lake-forest-park": lakeForestPark,
  "gas-appliance-connections/lynnwood": lynnwood,
  "gas-appliance-connections/marysville": marysville,
  "gas-appliance-connections/mercer-island": mercerIsland,
  "gas-appliance-connections/mill-creek": millCreek,
  "gas-appliance-connections/monroe": monroe,
  "gas-appliance-connections/mountlake-terrace": mountlakeTerrace,
  "gas-appliance-connections/mukilteo": mukilteo,
  "gas-appliance-connections/newcastle": newcastle,
  "gas-appliance-connections/redmond": redmond,
  "gas-appliance-connections/sammamish": sammamish,
  "gas-appliance-connections/seattle": seattle,
  "gas-appliance-connections/shoreline": shoreline,
  "gas-appliance-connections/snohomish": snohomish,
  "gas-appliance-connections/woodinville": woodinville,
};
