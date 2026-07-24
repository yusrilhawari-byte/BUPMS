import { SUPPORTED_EQUIPMENT_TYPES } from "@/features/master-data/constants";
import type { EquipmentCategoryRecord, EquipmentTypeRecord } from "@/features/master-data/types";

const CREATED_AT = "2026-07-01T08:00:00.000Z";
const UPDATED_AT = "2026-07-16T04:00:00.000Z";

/** Maps supported equipment type names to category codes. */
const TYPE_CATEGORY_MAP: Record<(typeof SUPPORTED_EQUIPMENT_TYPES)[number], string> = {
  Boiler: "HT",
  Economizer: "HT",
  Burner: "VAL",
  "Feedwater Pump": "ROT",
  "Condensate Pump": "ROT",
  Softener: "WT",
  Deaerator: "HT",
  "Flash Tank": "HT",
  "Steam Header": "HT",
  "Gas Regulator": "VAL",
  "FD Fan": "ROT",
  "ID Fan": "ROT",
  Blower: "ROT",
  "Control Valve": "VAL",
  "Safety Valve": "VAL",
  "Pressure Gauge": "INST",
  "Temperature Sensor": "INST",
  "Flow Meter": "INST",
  "Water Meter": "INST",
  "Gas Meter": "INST",
};

const CATEGORY_DEFINITIONS = [
  { code: "ROT", name: "Rotating Equipment", description: "Pumps, fans, blowers." },
  { code: "HT", name: "Heat Transfer", description: "Boilers, economizers, headers." },
  { code: "INST", name: "Instrumentation", description: "Sensors, gauges, meters." },
  { code: "VAL", name: "Valves & Controls", description: "Control valves, safety valves, burners." },
  { code: "WT", name: "Water Treatment", description: "Softeners and treatment equipment." },
] as const;

function toTypeCode(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase()
    .slice(0, 16);
}

function toTypeId(name: string): string {
  return `eq-type-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function buildSupportedEquipmentCategories(): EquipmentCategoryRecord[] {
  return CATEGORY_DEFINITIONS.map((category) => ({
    id: `eq-cat-${category.code.toLowerCase()}`,
    code: category.code,
    name: category.name,
    description: category.description,
    status: "active" as const,
    createdAt: CREATED_AT,
    updatedAt: UPDATED_AT,
  }));
}

export function buildSupportedEquipmentTypes(
  categories: EquipmentCategoryRecord[]
): EquipmentTypeRecord[] {
  const categoryByCode = new Map(categories.map((category) => [category.code, category.id]));

  return SUPPORTED_EQUIPMENT_TYPES.map((name) => {
    const categoryCode = TYPE_CATEGORY_MAP[name];
    const categoryId = categoryByCode.get(categoryCode) ?? categories[0]?.id ?? "eq-cat-ht";

    return {
      id: toTypeId(name),
      categoryId,
      code: toTypeCode(name),
      name,
      description: `${name} equipment type.`,
      status: "active" as const,
      createdAt: CREATED_AT,
      updatedAt: UPDATED_AT,
    };
  });
}

/** Resolves legacy seed type IDs to the generated supported type IDs. */
export const LEGACY_TYPE_ID_MAP: Record<string, string> = {
  "eq-type-boiler": toTypeId("Boiler"),
  "eq-type-economizer": toTypeId("Economizer"),
  "eq-type-feedwater-pump": toTypeId("Feedwater Pump"),
  "eq-type-steam-header": toTypeId("Steam Header"),
  "eq-type-pressure-gauge": toTypeId("Pressure Gauge"),
};

export function resolveEquipmentTypeId(typeId: string): string {
  return LEGACY_TYPE_ID_MAP[typeId] ?? typeId;
}
