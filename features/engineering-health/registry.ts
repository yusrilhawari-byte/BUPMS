/**
 * Engineering Health Registry.
 * Future disciplines register here to enrich the Boiler Health Index.
 */

import type { EngineeringDisciplineId } from "@/features/engineering-disciplines/registry";

export type HealthDisciplineRegistration = {
  disciplineId: EngineeringDisciplineId;
  title: string;
  weight: number;
  status: "active" | "planned";
};

export const HEALTH_DISCIPLINE_REGISTRY: HealthDisciplineRegistration[] = [
  {
    disciplineId: "combustion",
    title: "Combustion Intelligence",
    weight: 0.35,
    status: "active",
  },
  {
    disciplineId: "feedwater",
    title: "Feedwater Intelligence",
    weight: 0.25,
    status: "active",
  },
  {
    disciplineId: "steam",
    title: "Steam Intelligence",
    weight: 0.2,
    status: "active",
  },
  {
    disciplineId: "water-treatment",
    title: "Water Treatment Intelligence",
    weight: 0.2,
    status: "active",
  },
  {
    disciplineId: "energy",
    title: "Energy Intelligence",
    weight: 0.1,
    status: "planned",
  },
];

export function getActiveHealthDisciplines(): HealthDisciplineRegistration[] {
  return HEALTH_DISCIPLINE_REGISTRY.filter((d) => d.status === "active");
}

export function getHealthDisciplineWeight(
  disciplineId: EngineeringDisciplineId
): number {
  return (
    HEALTH_DISCIPLINE_REGISTRY.find((d) => d.disciplineId === disciplineId)
      ?.weight ?? 0
  );
}
