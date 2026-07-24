import type { TwinTemplate } from "@/features/digital-twin/types/twin.types";

/** Helper to create twin template. */
function createTemplate(
  id: string,
  code: string,
  title: string,
  category: TwinTemplate["category"],
  equipmentType: TwinTemplate["equipmentType"],
  systemArea: string,
  topologyLevel: TwinTemplate["topologyLevel"] = null,
  defaultLayer: number = 3
): TwinTemplate {
  return {
    id,
    code,
    title,
    description: `Digital twin template for ${title.toLowerCase()}.`,
    category,
    equipmentType,
    systemArea,
    topologyLevel,
    defaultLayer,
    tags: [category.toLowerCase(), systemArea],
  };
}

/** 45 seed digital twin templates. */
export const SEED_TWIN_TEMPLATES: TwinTemplate[] = [
  // PLANT (3)
  createTemplate("dt-pl01", "DT-PLANT-001", "Digital Plant Root", "PLANT", "PLANT", "plant-root", "PLANT", 0),
  createTemplate("dt-pl02", "DT-PLANT-002", "Plant Synchronization Root", "PLANT", "PLANT", "plant-root", "PLANT", 0),
  createTemplate("dt-pl03", "DT-PLANT-003", "Plant Visualization Root", "PLANT", "PLANT", "plant-root", "PLANT", 0),

  // BOILER (6)
  createTemplate("dt-bl01", "DT-BOILER-001", "Boiler 1 Twin", "BOILER", "BOILER", "boiler-area", "EQUIPMENT"),
  createTemplate("dt-bl02", "DT-BOILER-002", "Boiler 2 Twin", "BOILER", "BOILER", "boiler-area", "EQUIPMENT"),
  createTemplate("dt-bl03", "DT-BOILER-003", "Boiler 3 Twin", "BOILER", "BOILER", "boiler-area", "EQUIPMENT"),
  createTemplate("dt-bl04", "DT-BOILER-004", "Boiler Combustion Twin", "BOILER", "COMBUSTION", "boiler-area", "COMPONENT"),
  createTemplate("dt-bl05", "DT-BOILER-005", "Boiler Safety Twin", "BOILER", "BOILER", "boiler-area", "COMPONENT"),
  createTemplate("dt-bl06", "DT-BOILER-006", "Boiler Maintenance Twin", "BOILER", "BOILER", "boiler-area", "COMPONENT"),

  // STEAM (5)
  createTemplate("dt-st01", "DT-STEAM-001", "Steam Header Twin", "STEAM", "STEAM_HEADER", "steam-area", "EQUIPMENT"),
  createTemplate("dt-st02", "DT-STEAM-002", "Steam Distribution Twin", "STEAM", "STEAM_DISTRIBUTION", "steam-area", "EQUIPMENT"),
  createTemplate("dt-st03", "DT-STEAM-003", "Steam Demand Twin", "STEAM", "STEAM_DEMAND", "steam-area", "EQUIPMENT"),
  createTemplate("dt-st04", "DT-STEAM-004", "High Pressure Steam Twin", "STEAM", "STEAM_HEADER", "steam-area", "COMPONENT"),
  createTemplate("dt-st05", "DT-STEAM-005", "Low Pressure Steam Twin", "STEAM", "STEAM_DISTRIBUTION", "steam-area", "COMPONENT"),

  // WATER (8)
  createTemplate("dt-wt01", "DT-WATER-001", "Softener Twin", "WATER", "SOFTENER", "water-area", "EQUIPMENT"),
  createTemplate("dt-wt02", "DT-WATER-002", "Deaerator Twin", "WATER", "DEAERATOR", "water-area", "EQUIPMENT"),
  createTemplate("dt-wt03", "DT-WATER-003", "Feedwater Twin", "WATER", "FEEDWATER", "water-area", "EQUIPMENT"),
  createTemplate("dt-wt04", "DT-WATER-004", "Condensate Twin", "WATER", "CONDENSATE", "water-area", "EQUIPMENT"),
  createTemplate("dt-wt05", "DT-WATER-005", "Makeup Water Twin", "WATER", "FEEDWATER", "water-area", "COMPONENT"),
  createTemplate("dt-wt06", "DT-WATER-006", "Chemical Treatment Twin", "WATER", "SOFTENER", "water-area", "COMPONENT"),
  createTemplate("dt-wt07", "DT-WATER-007", "Pump Suction Twin", "WATER", "PUMP", "water-area", "COMPONENT"),
  createTemplate("dt-wt08", "DT-WATER-008", "Blowdown Twin", "WATER", "FEEDWATER", "water-area", "COMPONENT"),

  // FUEL (5)
  createTemplate("dt-fl01", "DT-GAS-001", "Gas System Twin", "FUEL", "GAS_SYSTEM", "fuel-area", "EQUIPMENT"),
  createTemplate("dt-fl02", "DT-GAS-002", "Fuel Consumption Twin", "FUEL", "FUEL_CONSUMPTION", "fuel-area", "EQUIPMENT"),
  createTemplate("dt-fl03", "DT-GAS-003", "Combustion Twin", "FUEL", "COMBUSTION", "fuel-area", "EQUIPMENT"),
  createTemplate("dt-fl04", "DT-GAS-004", "Burner Twin", "FUEL", "COMBUSTION", "fuel-area", "COMPONENT"),
  createTemplate("dt-fl05", "DT-GAS-005", "Fuel Safety Twin", "FUEL", "GAS_SYSTEM", "fuel-area", "COMPONENT"),

  // PUMP (2)
  createTemplate("dt-pu01", "DT-PUMP-001", "Feedwater Pump Twin", "PUMP", "PUMP", "auxiliary-area", "EQUIPMENT"),
  createTemplate("dt-pu02", "DT-PUMP-002", "Condensate Pump Twin", "PUMP", "PUMP", "auxiliary-area", "EQUIPMENT"),

  // VALVE (2)
  createTemplate("dt-vl01", "DT-VALVE-001", "Control Valve Twin", "VALVE", "VALVE", "auxiliary-area", "EQUIPMENT"),
  createTemplate("dt-vl02", "DT-VALVE-002", "Safety Valve Twin", "VALVE", "VALVE", "auxiliary-area", "EQUIPMENT"),

  // FAN (3)
  createTemplate("dt-fn01", "DT-FAN-001", "Induced Draft Fan Twin", "FAN", "FAN", "auxiliary-area", "EQUIPMENT"),
  createTemplate("dt-fn02", "DT-FAN-002", "Forced Draft Fan Twin", "FAN", "FAN", "auxiliary-area", "EQUIPMENT"),
  createTemplate("dt-fn03", "DT-FAN-003", "Blower Twin", "FAN", "BLOWER", "auxiliary-area", "EQUIPMENT"),

  // EQUIPMENT (4)
  createTemplate("dt-eq01", "DT-EQUIP-001", "Economizer Twin", "EQUIPMENT", "ECONOMIZER", "auxiliary-area", "EQUIPMENT"),
  createTemplate("dt-eq02", "DT-EQUIP-002", "Utility Twin", "EQUIPMENT", "UTILITY", "utility-area", "EQUIPMENT"),
  createTemplate("dt-eq03", "DT-EQUIP-003", "Electrical Utility Twin", "EQUIPMENT", "UTILITY", "utility-area", "COMPONENT"),
  createTemplate("dt-eq04", "DT-EQUIP-004", "Instrument Air Twin", "EQUIPMENT", "UTILITY", "utility-area", "COMPONENT"),

  // TOPOLOGY (3)
  createTemplate("dt-tp01", "DT-TOPOLOGY-001", "Plant Topology Root", "TOPOLOGY", null, "plant-root", "PLANT", 0),
  createTemplate("dt-tp02", "DT-TOPOLOGY-002", "System Topology", "TOPOLOGY", null, "system-root", "SYSTEM", 2),
  createTemplate("dt-tp03", "DT-TOPOLOGY-003", "Equipment Topology", "TOPOLOGY", null, "equipment-root", "EQUIPMENT", 3),

  // RELATION (3)
  createTemplate("dt-rl01", "DT-RELATION-001", "Parent-Child Relation", "RELATION", null, "relations", null),
  createTemplate("dt-rl02", "DT-RELATION-002", "Flow Relation", "RELATION", null, "relations", null),
  createTemplate("dt-rl03", "DT-RELATION-003", "Dependency Relation", "RELATION", null, "relations", null),

  // VISUAL (3)
  createTemplate("dt-vs01", "DT-VISUAL-001", "Plant Visualization Layer", "VISUAL", null, "visualization", "PLANT", 0),
  createTemplate("dt-vs02", "DT-VISUAL-002", "System Visualization Layer", "VISUAL", null, "visualization", "SYSTEM", 2),
  createTemplate("dt-vs03", "DT-VISUAL-003", "Equipment Visualization Layer", "VISUAL", null, "visualization", "EQUIPMENT", 3),
];
