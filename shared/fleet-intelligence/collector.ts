/**
 * Normalize fleet input and collect boiler snapshots.
 */

import { findAssetByEquipmentId } from "@/shared/plant-model";
import { parseCapacityValue, resolveOperatingStatus } from "./registry";
import type {
  BoilerFleetEntry,
  BoilerOperatingStatus,
  FleetInput,
  ProductionSnapshot,
} from "./types";

export type NormalizedBoilerSnapshot = {
  entry: BoilerFleetEntry;
  production: ProductionSnapshot;
  healthScore: number;
  efficiencyScore: number;
  fuelIndex: number | null;
};

export function normalizeFleetInput(input: FleetInput): {
  plantId: string | null;
  plantName: string;
  timestamp: string;
  boilers: NormalizedBoilerSnapshot[];
  fleetSteamDemand: number | null;
} {
  const boilers = input.boilers.map((entry) => normalizeBoilerEntry(entry));
  return {
    plantId: input.plantId ?? null,
    plantName: input.plantName ?? "Boiler House",
    timestamp: input.timestamp ?? new Date().toISOString(),
    boilers,
    fleetSteamDemand: input.fleetSteamDemand ?? null,
  };
}

export function normalizeBoilerEntry(
  entry: BoilerFleetEntry
): NormalizedBoilerSnapshot {
  const asset = findAssetByEquipmentId(entry.equipmentId);
  const assetCapacity = parseCapacityValue(asset?.capacity ?? null);

  const steamDiscipline = entry.boilerHealth.disciplineScores.find(
    (d) => d.disciplineId === "steam"
  );
  const combustionDiscipline = entry.boilerHealth.disciplineScores.find(
    (d) => d.disciplineId === "combustion"
  );

  const efficiencyScore =
    entry.productionSnapshot?.efficiencyScore ??
    (steamDiscipline && combustionDiscipline
      ? Math.round((steamDiscipline.score + combustionDiscipline.score) / 2)
      : entry.boilerHealth.overallHealthScore);

  const operatingStatus = resolveOperatingStatus(
    entry.situationAwareness.overallSituation,
    entry.actionCenter.overallStatus,
    entry.operationalPriority.overallOperationalStatus,
    entry.productionSnapshot?.operationalStatus
  );

  const production: ProductionSnapshot = {
    currentSteamProduction:
      entry.productionSnapshot?.currentSteamProduction ?? null,
    productionCapacity:
      entry.productionSnapshot?.productionCapacity ?? assetCapacity,
    steamDemand: entry.productionSnapshot?.steamDemand ?? null,
    efficiencyScore,
    fuelConsumptionIndex:
      entry.productionSnapshot?.fuelConsumptionIndex ??
      (combustionDiscipline ? 100 - combustionDiscipline.score : null),
    operationalStatus: operatingStatus,
    unit: entry.productionSnapshot?.unit ?? "t/h",
  };

  return {
    entry,
    production,
    healthScore: entry.boilerHealth.overallHealthScore,
    efficiencyScore,
    fuelIndex: production.fuelConsumptionIndex,
  };
}

export function countByOperatingStatus(
  boilers: NormalizedBoilerSnapshot[],
  status: BoilerOperatingStatus
): number {
  return boilers.filter((b) => b.production.operationalStatus === status).length;
}
