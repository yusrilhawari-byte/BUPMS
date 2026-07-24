/**
 * Engineering Discipline Registry.
 * Future disciplines plug in here without architecture changes.
 */

export type EngineeringDisciplineId =
  | "combustion"
  | "feedwater"
  | "steam"
  | "water-treatment"
  | "energy"
  | "health-index";

export type EngineeringDisciplineEntry = {
  id: EngineeringDisciplineId;
  title: string;
  description: string;
  capabilityIds: string[];
  status: "active" | "planned";
};

export const ENGINEERING_DISCIPLINE_REGISTRY: EngineeringDisciplineEntry[] = [
  {
    id: "combustion",
    title: "Combustion Intelligence",
    description:
      "Single source of truth for all combustion-related engineering analysis.",
    capabilityIds: [
      "boiler-efficiency",
      "specific-gas",
      "gas-measurement",
      "combustion-efficiency",
      "excess-air",
      "oxygen",
      "carbon-dioxide",
      "carbon-monoxide",
      "flue-gas-loss",
      "stack-loss",
      "burner-performance",
    ],
    status: "active",
  },
  {
    id: "feedwater",
    title: "Feedwater Intelligence",
    description:
      "Complete feedwater system engineering analysis from makeup water to boiler entry.",
    capabilityIds: [
      "feedwater-performance",
      "feedwater-pump",
      "deaerator-performance",
      "economizer-performance",
      "feedwater-temperature",
      "feedwater-pressure",
      "condensate-return",
      "makeup-water-ratio",
    ],
    status: "active",
  },
  {
    id: "steam",
    title: "Steam Intelligence",
    description:
      "Complete steam system engineering analysis — generation, distribution, utilization, and energy delivery.",
    capabilityIds: [
      "steam-production",
      "steam-pressure",
      "steam-temperature",
      "steam-quality",
      "steam-header",
      "steam-distribution",
      "steam-demand",
      "flash-tank-performance",
    ],
    status: "active",
  },
  {
    id: "water-treatment",
    title: "Water Treatment Intelligence",
    description:
      "Complete boiler water treatment engineering discipline — softening, chemistry, blowdown, cycles, and deaeration.",
    capabilityIds: [
      "softener-performance",
      "resin-health",
      "water-hardness",
      "conductivity-management",
      "ph-management",
      "chemical-dosing",
      "blowdown-optimization",
      "cycles-of-concentration",
      "deaerator-water-quality",
      "overall-water-treatment",
    ],
    status: "active",
  },
  {
    id: "energy",
    title: "Energy Intelligence",
    description: "Plant energy engineering discipline — planned.",
    capabilityIds: [],
    status: "planned",
  },
  {
    id: "health-index",
    title: "Health Index Intelligence",
    description: "Equipment health index discipline — planned.",
    capabilityIds: [],
    status: "planned",
  },
];

export function getDiscipline(
  id: EngineeringDisciplineId
): EngineeringDisciplineEntry | undefined {
  return ENGINEERING_DISCIPLINE_REGISTRY.find((d) => d.id === id);
}

export function getActiveDisciplines(): EngineeringDisciplineEntry[] {
  return ENGINEERING_DISCIPLINE_REGISTRY.filter((d) => d.status === "active");
}
