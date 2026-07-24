import type { PlantTemplate } from "@/features/engineering-plant-state/types/plant-state.types";

/** Helper to create plant template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: PlantTemplate["category"],
  engineeringCategory: string,
  componentType: string,
  defaultHealth: number = 75,
  defaultConfidence: number = 70
): PlantTemplate {
  return {
    id,
    code,
    title,
    description: `Plant template for ${title.toLowerCase()}.`,
    category,
    engineeringCategory,
    componentType,
    defaultHealth,
    defaultConfidence,
    tags: [category.toLowerCase(), engineeringCategory, componentType],
  };
}

/** 40 seed plant templates. */
export const SEED_PLANT_TEMPLATES: PlantTemplate[] = [
  // BOILER (6)
  createTemplate("plt-bl01", "PLANT-BOILER-001", "Boiler 1", "BOILER", "boiler", "boiler", 78, 72),
  createTemplate("plt-bl02", "PLANT-BOILER-002", "Boiler 2", "BOILER", "boiler", "boiler", 76, 70),
  createTemplate("plt-bl03", "PLANT-BOILER-003", "Boiler 3", "BOILER", "boiler", "boiler", 74, 68),
  createTemplate("plt-bl04", "PLANT-BOILER-004", "Boiler Combustion Zone", "BOILER", "combustion", "boiler", 75, 71),
  createTemplate("plt-bl05", "PLANT-BOILER-005", "Boiler Safety Zone", "BOILER", "safety", "boiler", 82, 80),
  createTemplate("plt-bl06", "PLANT-BOILER-006", "Boiler Maintenance Zone", "BOILER", "maintenance", "boiler", 70, 65),

  // STEAM (5)
  createTemplate("plt-st01", "PLANT-STEAM-001", "Steam Header", "STEAM", "steam", "steam_header", 77, 73),
  createTemplate("plt-st02", "PLANT-STEAM-002", "Steam Distribution", "STEAM", "steam", "steam_distribution", 75, 71),
  createTemplate("plt-st03", "PLANT-STEAM-003", "Steam Demand", "STEAM", "operations", "steam_demand", 73, 69),
  createTemplate("plt-st04", "PLANT-STEAM-004", "High Pressure Steam", "STEAM", "steam", "steam_hp", 76, 72),
  createTemplate("plt-st05", "PLANT-STEAM-005", "Low Pressure Steam", "STEAM", "steam", "steam_lp", 74, 70),

  // WATER (8)
  createTemplate("plt-wt01", "PLANT-WATER-001", "Softener", "WATER", "water", "softener", 72, 68),
  createTemplate("plt-wt02", "PLANT-WATER-002", "Deaerator", "WATER", "water", "deaerator", 74, 70),
  createTemplate("plt-wt03", "PLANT-WATER-003", "Feedwater System", "WATER", "water", "feedwater", 76, 72),
  createTemplate("plt-wt04", "PLANT-WATER-004", "Condensate Return", "WATER", "water", "condensate", 73, 69),
  createTemplate("plt-wt05", "PLANT-WATER-005", "Makeup Water", "WATER", "water", "makeup", 71, 67),
  createTemplate("plt-wt06", "PLANT-WATER-006", "Chemical Treatment", "WATER", "water", "chemical", 70, 66),
  createTemplate("plt-wt07", "PLANT-WATER-007", "Boiler Feed Pump Suction", "WATER", "water", "pump_suction", 75, 71),
  createTemplate("plt-wt08", "PLANT-WATER-008", "Boiler Blowdown", "WATER", "water", "blowdown", 68, 64),

  // FUEL (5)
  createTemplate("plt-fl01", "PLANT-GAS-001", "Gas Regulator System", "FUEL", "combustion", "gas_regulator", 77, 73),
  createTemplate("plt-fl02", "PLANT-GAS-002", "Fuel Consumption", "FUEL", "energy", "fuel_consumption", 75, 71),
  createTemplate("plt-fl03", "PLANT-GAS-003", "Combustion Control", "FUEL", "combustion", "combustion", 78, 74),
  createTemplate("plt-fl04", "PLANT-GAS-004", "Burner Management", "FUEL", "combustion", "burner", 76, 72),
  createTemplate("plt-fl05", "PLANT-GAS-005", "Fuel Safety Interlock", "FUEL", "safety", "fuel_safety", 80, 78),

  // AUXILIARY (10)
  createTemplate("plt-ax01", "PLANT-AUX-001", "Feedwater Pump", "AUXILIARY", "maintenance", "feedwater_pump", 74, 70),
  createTemplate("plt-ax02", "PLANT-AUX-002", "Control Valve Bank", "AUXILIARY", "operations", "valve", 72, 68),
  createTemplate("plt-ax03", "PLANT-AUX-003", "Safety Valve Bank", "AUXILIARY", "safety", "valve", 78, 76),
  createTemplate("plt-ax04", "PLANT-AUX-004", "Forced Draft Blower", "AUXILIARY", "combustion", "blower", 75, 71),
  createTemplate("plt-ax05", "PLANT-AUX-005", "Induced Draft Fan", "AUXILIARY", "combustion", "fan_id", 74, 70),
  createTemplate("plt-ax06", "PLANT-AUX-006", "Forced Draft Fan", "AUXILIARY", "combustion", "fan_fd", 74, 70),
  createTemplate("plt-ax07", "PLANT-AUX-007", "Economizer", "AUXILIARY", "energy", "economizer", 76, 72),
  createTemplate("plt-ax08", "PLANT-AUX-008", "Air Preheater", "AUXILIARY", "energy", "air_preheater", 73, 69),
  createTemplate("plt-ax09", "PLANT-AUX-009", "Stack Emission Monitor", "AUXILIARY", "safety", "stack", 77, 73),
  createTemplate("plt-ax10", "PLANT-AUX-010", "Condensate Pump", "AUXILIARY", "maintenance", "condensate_pump", 72, 68),

  // UTILITY (3)
  createTemplate("plt-ut01", "PLANT-UTILITY-001", "Electrical Utility", "UTILITY", "operations", "electrical", 75, 71),
  createTemplate("plt-ut02", "PLANT-UTILITY-002", "Instrument Air", "UTILITY", "operations", "instrument_air", 73, 69),
  createTemplate("plt-ut03", "PLANT-UTILITY-003", "Plant Utilities Aggregate", "UTILITY", "general", "utilities", 74, 70),

  // HEALTH (3)
  createTemplate("plt-hl01", "PLANT-HEALTH-001", "Overall Plant Health", "HEALTH", "general", "overall_health", 75, 72),
  createTemplate("plt-hl02", "PLANT-HEALTH-002", "Engineering Health", "HEALTH", "general", "engineering_health", 74, 71),
  createTemplate("plt-hl03", "PLANT-HEALTH-003", "Operational Readiness", "HEALTH", "operations", "operational_readiness", 73, 70),
];
