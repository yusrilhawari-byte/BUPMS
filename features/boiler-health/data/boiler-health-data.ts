import { KPI_DATA } from "@/features/dashboard/data/kpi-data";
import { runBoilerEfficiencyCapability } from "@/features/engineering-capabilities/boiler-efficiency";
import {
  runSpecificGasCapability,
  toKpiHealthStatus,
} from "@/features/engineering-capabilities/specific-gas";
import {
  mapBoilerHealthToWorkspace,
  runBoilerHealthIndex,
} from "@/features/engineering-health/boiler-health";
import {
  runFeedwaterIntelligence,
} from "@/features/engineering-disciplines/feedwater";
import {
  runSteamIntelligence,
} from "@/features/engineering-disciplines/steam";
import {
  runWaterTreatmentIntelligence,
} from "@/features/engineering-disciplines/water-treatment";
import {
  mapTimelineToWorkspace,
  runBoilerHealthTimeline,
} from "@/features/engineering-health/history";
import type { IKpiCard } from "@/shared/interfaces";

/** Feedwater Intelligence — second engineering discipline for Boiler B. */
export const FEEDWATER_INTELLIGENCE = runFeedwaterIntelligence({
  equipmentId: "BLR-B-002",
  plantId: "plant-boiler-house-001",
  boilerId: "BLR-B-002",
  areaId: "feedwater-system",
});

/** Steam Intelligence — third engineering discipline for Boiler B. */
export const STEAM_INTELLIGENCE = runSteamIntelligence({
  equipmentId: "BLR-B-002",
  plantId: "plant-boiler-house-001",
  boilerId: "BLR-B-002",
  areaId: "steam-system",
});

/** Water Treatment Intelligence — fourth engineering discipline for Boiler B. */
export const WATER_TREATMENT_INTELLIGENCE = runWaterTreatmentIntelligence({
  equipmentId: "BLR-B-002",
  plantId: "plant-boiler-house-001",
  boilerId: "BLR-B-002",
  areaId: "water-treatment-system",
});

/** Boiler Health Index — executive engineering summary for Boiler B. */
export const BOILER_HEALTH_INDEX = runBoilerHealthIndex({
  equipmentId: "BLR-B-002",
  boilerName: "Boiler B",
});

/** Health timeline and forecast for Boiler B. */
export const BOILER_HEALTH_TIMELINE = runBoilerHealthTimeline(
  BOILER_HEALTH_INDEX,
  { range: "7-days" }
);

export const BOILER_EFFICIENCY_CAPABILITY = runBoilerEfficiencyCapability();
export const SPECIFIC_GAS_CAPABILITY = runSpecificGasCapability();

function buildBoilerEfficiencyKpi(): IKpiCard {
  const baseKpi = KPI_DATA.find((kpi) => kpi.id === "boiler-efficiency");
  const { calculation, metadata } = BOILER_EFFICIENCY_CAPABILITY;

  if (!baseKpi) {
    return {
      id: metadata.id,
      label: metadata.title,
      value: `${calculation.efficiency}%`,
      comparison: {
        value: `${calculation.differenceFromTarget}%`,
        direction: calculation.differenceFromTarget >= 0 ? "up" : "down",
        isPositive: calculation.differenceFromTarget >= 0,
        label: "vs target",
      },
      sparkline: [],
      status: calculation.status,
    };
  }

  return {
    ...baseKpi,
    value: `${calculation.efficiency}%`,
    status: calculation.status,
  };
}

function buildSpecificGasKpi(): IKpiCard {
  const baseKpi = KPI_DATA.find((kpi) => kpi.id === "fuel-per-ton");
  const { calculation, metadata } = SPECIFIC_GAS_CAPABILITY;

  if (!baseKpi) {
    return {
      id: metadata.id,
      label: metadata.title,
      value: `${calculation.specificGasNm3PerTon} ${metadata.unit}`,
      comparison: {
        value: `+${calculation.deviationFromTarget} Nm³/ton`,
        direction: "up",
        isPositive: false,
        label: "vs target",
      },
      sparkline: [],
      status: toKpiHealthStatus(calculation.status),
    };
  }

  return {
    ...baseKpi,
    id: metadata.id,
    label: "Specific Gas Consumption",
    value: `${calculation.specificGasNm3PerTon} Nm³/ton`,
    status: toKpiHealthStatus(calculation.status),
  };
}

function buildExecutiveKpis(): IKpiCard[] {
  return KPI_DATA.map((kpi) => {
    if (kpi.id === "boiler-efficiency") return buildBoilerEfficiencyKpi();
    if (kpi.id === "fuel-per-ton") return buildSpecificGasKpi();
    return kpi;
  });
}

export const BOILER_HEALTH_DATA = mapBoilerHealthToWorkspace(BOILER_HEALTH_INDEX, {
  executiveKpis: buildExecutiveKpis(),
});

BOILER_HEALTH_DATA.timeline = mapTimelineToWorkspace(BOILER_HEALTH_TIMELINE);
