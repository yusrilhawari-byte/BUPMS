/**
 * Fleet workspace pipeline resolver.
 * Boiler B uses live engine pipeline. A/C use deterministic demo adaptation — no engine calls.
 */

import {
  BOILER_EFFICIENCY_CAPABILITY,
  SPECIFIC_GAS_CAPABILITY,
} from "@/features/boiler-health/data/boiler-health-data";
import {
  BOILER_FLEET,
  type BoilerFleetKey,
} from "@/features/boiler-health/constants/boiler-workspace-config";
import {
  getMissionControlPipeline,
  refreshMissionControlPipeline,
  type MissionControlPipelineResult,
} from "@/features/dashboard/data/mission-control-pipeline";
import { mapToMissionControl as mapExecutiveToMissionControl } from "@/shared/executive-decision-card/mapping";
import { mapToMissionControl as mapPriorityToMissionControl } from "@/shared/operational-priority/mapping";
import { mapToMissionControl as mapOpportunityToMissionControl } from "@/shared/engineering-opportunity/mapping";
import { mapToMissionControl as mapSituationToMissionControl } from "@/shared/situation-awareness/mapping";
import { mapToMissionControl as mapRiskToMissionControl } from "@/shared/risk-radar/mapping";
import { mapToMissionControl as mapActionToMissionControl } from "@/shared/action-center/mapping";
import { mapToMissionControlReasoning } from "@/shared/root-cause-reasoning/mapping";

type FleetDemoProfile = {
  healthScore: number;
  efficiency: number;
  steamProduction: number;
  fuelConsumption: number;
  specificGas: number;
  excessO2: number;
  stackTemperature: number;
  scoreDelta: number;
};

const FLEET_DEMO_PROFILES: Record<Exclude<BoilerFleetKey, "blr-b">, FleetDemoProfile> = {
  "blr-a": {
    healthScore: 89.4,
    efficiency: 89.4,
    steamProduction: 44.2,
    fuelConsumption: 2.52,
    specificGas: 58.8,
    excessO2: 3.6,
    stackTemperature: 205,
    scoreDelta: 2.2,
  },
  "blr-c": {
    healthScore: 87.8,
    efficiency: 87.8,
    steamProduction: 41.5,
    fuelConsumption: 2.74,
    specificGas: 62.1,
    excessO2: 4.0,
    stackTemperature: 221,
    scoreDelta: -1.4,
  },
};

function replaceFleetLabels(value: string, boilerName: string, equipmentId: string): string {
  return value
    .replaceAll("Boiler B", boilerName)
    .replaceAll("BLR-B-002", equipmentId);
}

function adaptPipelineForFleet(
  base: MissionControlPipelineResult,
  equipmentKey: Exclude<BoilerFleetKey, "blr-b">
): MissionControlPipelineResult {
  const fleet = BOILER_FLEET[equipmentKey];
  const profile = FLEET_DEMO_PROFILES[equipmentKey];
  const cloned = structuredClone(base);

  cloned.boilerHealth = {
    ...cloned.boilerHealth,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
    overallHealthScore: profile.healthScore,
    executiveSummary: {
      ...cloned.boilerHealth.executiveSummary,
      narrative: replaceFleetLabels(
        cloned.boilerHealth.executiveSummary.narrative,
        fleet.name,
        fleet.equipmentId
      ),
    },
    topFindings: cloned.boilerHealth.topFindings.map((f) =>
      replaceFleetLabels(f, fleet.name, fleet.equipmentId)
    ),
  };

  cloned.timeline = {
    ...cloned.timeline,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
    summary: {
      ...cloned.timeline.summary,
      headline: replaceFleetLabels(
        cloned.timeline.summary.headline,
        fleet.name,
        fleet.equipmentId
      ),
    },
    trend: {
      ...cloned.timeline.trend,
      interpretation: replaceFleetLabels(
        cloned.timeline.trend.interpretation,
        fleet.name,
        fleet.equipmentId
      ),
    },
    forecast: {
      ...cloned.timeline.forecast,
      interpretation: replaceFleetLabels(
        cloned.timeline.forecast.interpretation,
        fleet.name,
        fleet.equipmentId
      ),
      points: cloned.timeline.forecast.points.map((point) => ({
        ...point,
        projectedScore: Math.min(
          100,
          Math.max(0, Math.round(point.projectedScore + profile.scoreDelta))
        ),
      })),
    },
    timeline: {
      ...cloned.timeline.timeline,
      points: cloned.timeline.timeline.points.map((point) => ({
        ...point,
        healthScore: Math.min(
          100,
          Math.max(0, Math.round(point.healthScore + profile.scoreDelta))
        ),
      })),
    },
  };

  cloned.rootCause = {
    ...cloned.rootCause,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
    overallRootCause: replaceFleetLabels(
      cloned.rootCause.overallRootCause,
      fleet.name,
      fleet.equipmentId
    ),
  };

  cloned.executiveDecisionCard = {
    ...cloned.executiveDecisionCard,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
    overallHealth: profile.healthScore,
    headline: replaceFleetLabels(
      cloned.executiveDecisionCard.headline,
      fleet.name,
      fleet.equipmentId
    ),
    executiveSummary: replaceFleetLabels(
      cloned.executiveDecisionCard.executiveSummary,
      fleet.name,
      fleet.equipmentId
    ),
  };

  cloned.explanation = {
    ...cloned.explanation,
    recommendedAction: replaceFleetLabels(
      cloned.explanation.recommendedAction,
      fleet.name,
      fleet.equipmentId
    ),
    engineeringNarrative: cloned.explanation.engineeringNarrative.map((line) =>
      replaceFleetLabels(line, fleet.name, fleet.equipmentId)
    ),
  };

  cloned.operationalPriority = {
    ...cloned.operationalPriority,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
  };

  cloned.engineeringOpportunity = {
    ...cloned.engineeringOpportunity,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
  };

  cloned.situationAwareness = {
    ...cloned.situationAwareness,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
  };

  cloned.riskRadar = {
    ...cloned.riskRadar,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
  };

  cloned.actionCenter = {
    ...cloned.actionCenter,
    equipmentId: fleet.equipmentId,
    boilerName: fleet.name,
  };

  return {
    ...cloned,
    executiveView: mapExecutiveToMissionControl(cloned.executiveDecisionCard),
    priorityView: mapPriorityToMissionControl(cloned.operationalPriority),
    opportunityView: mapOpportunityToMissionControl(cloned.engineeringOpportunity),
    situationView: mapSituationToMissionControl(cloned.situationAwareness),
    riskView: mapRiskToMissionControl(cloned.riskRadar),
    actionView: mapActionToMissionControl(cloned.actionCenter),
    reasoningView: mapToMissionControlReasoning(cloned.rootCause),
  };
}

export function getBoilerWorkspacePipeline(
  equipmentKey: BoilerFleetKey,
  forceRefresh = false
): MissionControlPipelineResult {
  const base = forceRefresh
    ? refreshMissionControlPipeline()
    : getMissionControlPipeline();

  if (equipmentKey === "blr-b") {
    return base;
  }

  return adaptPipelineForFleet(base, equipmentKey);
}

export type BoilerComparisonMetrics = {
  equipmentKey: BoilerFleetKey;
  equipmentName: string;
  health: number;
  efficiency: number;
  steamProduction: number;
  fuelConsumption: number;
  specificGas: number;
  excessO2: number;
  stackTemperature: number;
  timelineTrend: string;
  recommendation: string;
  rootCause: string;
};

export function extractBoilerComparisonMetrics(
  pipeline: MissionControlPipelineResult,
  equipmentKey: BoilerFleetKey
): BoilerComparisonMetrics {
  const fleet = BOILER_FLEET[equipmentKey];

  if (equipmentKey === "blr-b") {
    return {
      equipmentKey,
      equipmentName: fleet.name,
      health: pipeline.boilerHealth.overallHealthScore,
      efficiency: BOILER_EFFICIENCY_CAPABILITY.calculation.efficiency,
      steamProduction: 42.8,
      fuelConsumption: 2.68,
      specificGas: SPECIFIC_GAS_CAPABILITY.calculation.specificGasNm3PerTon,
      excessO2: 4.2,
      stackTemperature: 218,
      timelineTrend: pipeline.timeline.summary.headline,
      recommendation: pipeline.explanation.recommendedAction,
      rootCause: pipeline.rootCause.overallRootCause,
    };
  }

  const profile = FLEET_DEMO_PROFILES[equipmentKey];
  return {
    equipmentKey,
    equipmentName: fleet.name,
    health: profile.healthScore,
    efficiency: profile.efficiency,
    steamProduction: profile.steamProduction,
    fuelConsumption: profile.fuelConsumption,
    specificGas: profile.specificGas,
    excessO2: profile.excessO2,
    stackTemperature: profile.stackTemperature,
    timelineTrend: pipeline.timeline.summary.headline,
    recommendation: pipeline.explanation.recommendedAction,
    rootCause: pipeline.rootCause.overallRootCause,
  };
}

export type BoilerCompareMode = "none" | "a-vs-b" | "b-vs-c" | "a-vs-c";

export const BOILER_COMPARE_OPTIONS: { id: BoilerCompareMode; label: string }[] = [
  { id: "none", label: "No Compare" },
  { id: "a-vs-b", label: "Boiler A vs B" },
  { id: "b-vs-c", label: "Boiler B vs C" },
  { id: "a-vs-c", label: "Boiler A vs C" },
];

export function isBoilerCompareMode(value: string | null): value is BoilerCompareMode {
  return BOILER_COMPARE_OPTIONS.some((option) => option.id === value);
}

export function resolveCompareBoilers(
  mode: BoilerCompareMode
): [BoilerFleetKey, BoilerFleetKey] | null {
  switch (mode) {
    case "a-vs-b":
      return ["blr-a", "blr-b"];
    case "b-vs-c":
      return ["blr-b", "blr-c"];
    case "a-vs-c":
      return ["blr-a", "blr-c"];
    default:
      return null;
  }
}
