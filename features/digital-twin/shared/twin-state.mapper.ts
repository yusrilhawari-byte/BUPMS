import { createValidator, type ValidationResult } from "@/lib/core/domain/validator";
import type { EngineeringPlantStateReport } from "@/features/engineering-plant-state/types/plant-state.types";
import type {
  PlantComponentSource,
  TwinSynchronizedState,
} from "@/features/digital-twin/types/twin.types";
import type { DigitalEquipmentType } from "@/features/digital-twin/types/twin.types";
import { SYSTEM_AREAS } from "@/features/digital-twin/constants/twin-config";

export { createValidator, type ValidationResult };

/** Validates EngineeringPlantStateReport input. */
export function validatePlantStateReportInput(
  report: EngineeringPlantStateReport
): ValidationResult {
  if (!report) {
    return {
      valid: false,
      errors: [{ field: "report", message: "Engineering plant state report is required." }],
    };
  }

  const errors: { field: string; message: string }[] = [];

  if (!report.plant) {
    errors.push({ field: "plant", message: "Plant object is required." });
  }

  if (!Array.isArray(report.boilers)) {
    errors.push({ field: "boilers", message: "Boilers must be an array." });
  }

  return { valid: errors.length === 0, errors };
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Maps plant component intelligence to synchronized twin state. */
export function mapToSynchronizedState(
  status: PlantComponentSource["status"],
  health: number,
  confidence: number,
  intelligence: PlantComponentSource["intelligence"]
): TwinSynchronizedState {
  return {
    status,
    health,
    confidence,
    recommendation: intelligence.recommendation,
    prediction: intelligence.prediction,
    decision: intelligence.decision,
    optimization: intelligence.optimization,
  };
}

/** Extracts all plant components from report as unified sources. */
export function extractPlantComponentSources(
  report: EngineeringPlantStateReport
): PlantComponentSource[] {
  const sources: PlantComponentSource[] = [];

  for (const boiler of report.boilers) {
    sources.push({
      id: boiler.id,
      code: boiler.code,
      name: boiler.name,
      status: boiler.status,
      health: boiler.health,
      confidence: boiler.confidence,
      intelligence: boiler.intelligence,
      equipmentType: "BOILER",
      systemArea: SYSTEM_AREAS.BOILER,
      metadata: boiler.metadata,
    });
  }

  const steamMappings: Array<[keyof typeof report.steam, DigitalEquipmentType]> = [
    ["header", "STEAM_HEADER"],
    ["distribution", "STEAM_DISTRIBUTION"],
    ["demand", "STEAM_DEMAND"],
  ];
  for (const [key, type] of steamMappings) {
    const component = report.steam[key];
    sources.push({
      id: component.id,
      code: component.code,
      name: component.name,
      status: component.status,
      health: component.health,
      confidence: component.confidence,
      intelligence: component.intelligence,
      equipmentType: type,
      systemArea: SYSTEM_AREAS.STEAM,
      metadata: component.metadata,
    });
  }

  const waterMappings: Array<[keyof typeof report.waterTreatment, DigitalEquipmentType]> = [
    ["softener", "SOFTENER"],
    ["deaerator", "DEAERATOR"],
    ["feedwater", "FEEDWATER"],
    ["condensate", "CONDENSATE"],
  ];
  for (const [key, type] of waterMappings) {
    const component = report.waterTreatment[key];
    sources.push({
      id: component.id,
      code: component.code,
      name: component.name,
      status: component.status,
      health: component.health,
      confidence: component.confidence,
      intelligence: component.intelligence,
      equipmentType: type,
      systemArea: SYSTEM_AREAS.WATER,
      metadata: component.metadata,
    });
  }

  const fuelMappings: Array<[keyof typeof report.fuelSystem, DigitalEquipmentType]> = [
    ["gasSystem", "GAS_SYSTEM"],
    ["fuelConsumption", "FUEL_CONSUMPTION"],
    ["combustion", "COMBUSTION"],
  ];
  for (const [key, type] of fuelMappings) {
    const component = report.fuelSystem[key];
    sources.push({
      id: component.id,
      code: component.code,
      name: component.name,
      status: component.status,
      health: component.health,
      confidence: component.confidence,
      intelligence: component.intelligence,
      equipmentType: type,
      systemArea: SYSTEM_AREAS.FUEL,
      metadata: component.metadata,
    });
  }

  sources.push({
    id: report.auxiliaries.feedwaterPump.id,
    code: report.auxiliaries.feedwaterPump.code,
    name: report.auxiliaries.feedwaterPump.name,
    status: report.auxiliaries.feedwaterPump.status,
    health: report.auxiliaries.feedwaterPump.health,
    confidence: report.auxiliaries.feedwaterPump.confidence,
    intelligence: report.auxiliaries.feedwaterPump.intelligence,
    equipmentType: "PUMP",
    systemArea: SYSTEM_AREAS.AUXILIARY,
    metadata: report.auxiliaries.feedwaterPump.metadata,
  });

  for (const valve of report.auxiliaries.valves) {
    sources.push({
      id: valve.id,
      code: valve.code,
      name: valve.name,
      status: valve.status,
      health: valve.health,
      confidence: valve.confidence,
      intelligence: valve.intelligence,
      equipmentType: "VALVE",
      systemArea: SYSTEM_AREAS.AUXILIARY,
      metadata: valve.metadata,
    });
  }

  for (const blower of report.auxiliaries.blowers) {
    sources.push({
      id: blower.id,
      code: blower.code,
      name: blower.name,
      status: blower.status,
      health: blower.health,
      confidence: blower.confidence,
      intelligence: blower.intelligence,
      equipmentType: "BLOWER",
      systemArea: SYSTEM_AREAS.AUXILIARY,
      metadata: blower.metadata,
    });
  }

  for (const fan of report.auxiliaries.fans) {
    sources.push({
      id: fan.id,
      code: fan.code,
      name: fan.name,
      status: fan.status,
      health: fan.health,
      confidence: fan.confidence,
      intelligence: fan.intelligence,
      equipmentType: "FAN",
      systemArea: SYSTEM_AREAS.AUXILIARY,
      metadata: fan.metadata,
    });
  }

  sources.push({
    id: report.auxiliaries.economizer.id,
    code: report.auxiliaries.economizer.code,
    name: report.auxiliaries.economizer.name,
    status: report.auxiliaries.economizer.status,
    health: report.auxiliaries.economizer.health,
    confidence: report.auxiliaries.economizer.confidence,
    intelligence: report.auxiliaries.economizer.intelligence,
    equipmentType: "ECONOMIZER",
    systemArea: SYSTEM_AREAS.AUXILIARY,
    metadata: report.auxiliaries.economizer.metadata,
  });

  for (const utility of report.utilities.components) {
    sources.push({
      id: utility.id,
      code: utility.code,
      name: utility.name,
      status: utility.status,
      health: utility.health,
      confidence: utility.confidence,
      intelligence: utility.intelligence,
      equipmentType: "UTILITY",
      systemArea: SYSTEM_AREAS.UTILITY,
      metadata: utility.metadata,
    });
  }

  return sources;
}
