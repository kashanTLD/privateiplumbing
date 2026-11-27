import { areas } from "@/content/areas";
import { services } from "@/content/services";
import type { ServiceAreaPageContent } from "@/lib/types";
import { waterHeatersPages } from "./water-heaters";
import { hiddenLeaksPages } from "./hidden-leaks";
import { waterServicePages } from "./water-service";
import { waterPressurePages } from "./water-pressure";
import { repipingPages } from "./repiping";
import { valvesPages } from "./valves";
import { drainsPages } from "./drains";
import { tanklessSystemsPages } from "./tankless-systems";
import { gasPipingPages } from "./gas-piping";
import { codeCorrectionsPages } from "./code-corrections";
import { unusualProblemsPages } from "./unusual-problems";
import { waterHeaterRepairReplacementPages } from "./water-heater-repair-replacement";
import { fiftyGallonWaterHeaterLeakRepairOrReplacementPages } from "./50-gallon-water-heater-leak-repair-or-replacement";
import { gasWaterHeatersPages } from "./gas-water-heaters";
import { electricWaterHeatersPages } from "./electric-water-heaters";
import { heatPumpHybridWaterHeatersPages } from "./heat-pump-hybrid-water-heaters";
import { waterHeaterMaintenanceFlushingPages } from "./water-heater-maintenance-flushing";
import { hotWaterRecirculationPages } from "./hot-water-recirculation";
import { thermostaticTemperingValvesPages } from "./thermostatic-tempering-valves";
import { expansionTanksPages } from "./expansion-tanks";
import { wholeHouseRepipingPages } from "./whole-house-repiping";
import { wholeHouseRepipingOrReplacementPages } from "./whole-house-repiping-or-replacement";
import { pexARepipingPages } from "./pex-a-repiping";
import { copperPipeRepairReplacementPages } from "./copper-pipe-repair-replacement";
import { galvanizedPipeReplacementPages } from "./galvanized-pipe-replacement";
import { waterServiceRepairPages } from "./water-service-repair";
import { waterServiceReplacementPages } from "./water-service-replacement";
import { mainWaterLineReplacementOrRepairPages } from "./main-water-line-replacement-or-repair";
import { mainWaterShutoffReplacementPages } from "./main-water-shutoff-replacement";
import { pressureReducingValvesPages } from "./pressure-reducing-valves";
import { waterPressureDiagnosisRepairPages } from "./water-pressure-diagnosis-repair";
import { leakDetectionDiagnosticsPages } from "./leak-detection-diagnostics";
import { waterLineLeakRepairPages } from "./water-line-leak-repair";
import { emergencyPlumbingRepairsPages } from "./emergency-plumbing-repairs";
import { toiletInstallationReplacementPages } from "./toilet-installation-replacement";
import { toiletRepairPages } from "./toilet-repair";
import { bidetInstallationPages } from "./bidet-installation";
import { faucetInstallationReplacementPages } from "./faucet-installation-replacement";
import { kitchenPlumbingPages } from "./kitchen-plumbing";
import { bathroomPlumbingPages } from "./bathroom-plumbing";
import { showerValveInstallationReplacementPages } from "./shower-valve-installation-replacement";
import { tubShowerPlumbingPages } from "./tub-shower-plumbing";
import { laundryPlumbingPages } from "./laundry-plumbing";
import { laundryBoxesDrainPansPages } from "./laundry-boxes-drain-pans";
import { utilitySinkInstallationPages } from "./utility-sink-installation";
import { dishwasherInstallationPlumbingPages } from "./dishwasher-installation-plumbing";
import { garbageDisposalInstallationReplacementPages } from "./garbage-disposal-installation-replacement";
import { angleStopReplacementPages } from "./angle-stop-replacement";
import { fixtureSupplyLineReplacementPages } from "./fixture-supply-line-replacement";
import { drainRepairReplacementPages } from "./drain-repair-replacement";
import { drainCleaningPages } from "./drain-cleaning";
import { sewerDrainCameraInspectionsPages } from "./sewer-drain-camera-inspections";
import { hydroJettingPages } from "./hydro-jetting";
import { wasteAndVentPipingPages } from "./waste-and-vent-piping";
import { plumbingVentAlterationsPages } from "./plumbing-vent-alterations";
import { plumbingRemodelsPages } from "./plumbing-remodels";
import { kitchenRemodelPlumbingPages } from "./kitchen-remodel-plumbing";
import { bathroomRemodelPlumbingPages } from "./bathroom-remodel-plumbing";
import { naturalGasLineInstallationRepairPages } from "./natural-gas-line-installation-repair";
import { gasApplianceConnectionsPages } from "./gas-appliance-connections";
import { cooktopRangeGasConnectionsPages } from "./cooktop-range-gas-connections";
import { hydronicHeatingPlumbingPages } from "./hydronic-heating-plumbing";
import { radiantFloorHeatingPlumbingPages } from "./radiant-floor-heating-plumbing";
import { boilerRelatedPlumbingPages } from "./boiler-related-plumbing";
import { backflowDcvaInstallationReplacementPages } from "./backflow-dcva-installation-replacement";
import { plumbingInspectionsTroubleshootingPages } from "./plumbing-inspections-troubleshooting";
import { permitRelatedPlumbingWorkPages } from "./permit-related-plumbing-work";
import type { ServiceAreaPageKey } from "./types";

export type { ServiceAreaPageKey } from "./types";

export const serviceAreaPageUi = {
  evidenceEyebrow: "The evidence",
  investigationEyebrow: "The investigation",
  solutionEyebrow: "The solution",
} as const;

/**
 * Editable page copy for every service×area route.
 * Edit a single page at `content/service-area-pages/{service}/{area}.ts`.
 */
export const serviceAreaPages = {
  ...waterHeatersPages,
  ...hiddenLeaksPages,
  ...waterServicePages,
  ...waterPressurePages,
  ...repipingPages,
  ...valvesPages,
  ...drainsPages,
  ...tanklessSystemsPages,
  ...gasPipingPages,
  ...codeCorrectionsPages,
  ...unusualProblemsPages,
  ...waterHeaterRepairReplacementPages,
  ...fiftyGallonWaterHeaterLeakRepairOrReplacementPages,
  ...gasWaterHeatersPages,
  ...electricWaterHeatersPages,
  ...heatPumpHybridWaterHeatersPages,
  ...waterHeaterMaintenanceFlushingPages,
  ...hotWaterRecirculationPages,
  ...thermostaticTemperingValvesPages,
  ...expansionTanksPages,
  ...wholeHouseRepipingPages,
  ...wholeHouseRepipingOrReplacementPages,
  ...pexARepipingPages,
  ...copperPipeRepairReplacementPages,
  ...galvanizedPipeReplacementPages,
  ...waterServiceRepairPages,
  ...waterServiceReplacementPages,
  ...mainWaterLineReplacementOrRepairPages,
  ...mainWaterShutoffReplacementPages,
  ...pressureReducingValvesPages,
  ...waterPressureDiagnosisRepairPages,
  ...leakDetectionDiagnosticsPages,
  ...waterLineLeakRepairPages,
  ...emergencyPlumbingRepairsPages,
  ...toiletInstallationReplacementPages,
  ...toiletRepairPages,
  ...bidetInstallationPages,
  ...faucetInstallationReplacementPages,
  ...kitchenPlumbingPages,
  ...bathroomPlumbingPages,
  ...showerValveInstallationReplacementPages,
  ...tubShowerPlumbingPages,
  ...laundryPlumbingPages,
  ...laundryBoxesDrainPansPages,
  ...utilitySinkInstallationPages,
  ...dishwasherInstallationPlumbingPages,
  ...garbageDisposalInstallationReplacementPages,
  ...angleStopReplacementPages,
  ...fixtureSupplyLineReplacementPages,
  ...drainRepairReplacementPages,
  ...drainCleaningPages,
  ...sewerDrainCameraInspectionsPages,
  ...hydroJettingPages,
  ...wasteAndVentPipingPages,
  ...plumbingVentAlterationsPages,
  ...plumbingRemodelsPages,
  ...kitchenRemodelPlumbingPages,
  ...bathroomRemodelPlumbingPages,
  ...naturalGasLineInstallationRepairPages,
  ...gasApplianceConnectionsPages,
  ...cooktopRangeGasConnectionsPages,
  ...hydronicHeatingPlumbingPages,
  ...radiantFloorHeatingPlumbingPages,
  ...boilerRelatedPlumbingPages,
  ...backflowDcvaInstallationReplacementPages,
  ...plumbingInspectionsTroubleshootingPages,
  ...permitRelatedPlumbingWorkPages,
} as Record<ServiceAreaPageKey, ServiceAreaPageContent>;

export function getServiceAreaPageKey(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageKey {
  return `${serviceSlug}/${areaSlug}`;
}

export function getServiceAreaPageContent(
  serviceSlug: string,
  areaSlug: string,
): ServiceAreaPageContent | undefined {
  return serviceAreaPages[getServiceAreaPageKey(serviceSlug, areaSlug)];
}

function assertServiceAreaPageCoverage(): void {
  const expected = services.flatMap((service) =>
    areas.list.map((area) => getServiceAreaPageKey(service.slug, area.slug)),
  );
  const missing = expected.filter((key) => !(key in serviceAreaPages));
  const unexpected = Object.keys(serviceAreaPages).filter(
    (key) => !expected.includes(key as ServiceAreaPageKey),
  );
  if (missing.length > 0 || unexpected.length > 0) {
    const parts: string[] = [];
    if (missing.length > 0) {
      parts.push(`Missing service-area page content for: ${missing.join(", ")}`);
    }
    if (unexpected.length > 0) {
      parts.push(`Unexpected service-area page keys: ${unexpected.join(", ")}`);
    }
    throw new Error(parts.join(" "));
  }
}

assertServiceAreaPageCoverage();
