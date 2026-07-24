/**
 * Mission Control pipeline orchestrator.
 * Engine orchestration lives here — Mission Control UI reads projections only.
 */

import {
  FEEDWATER_INTELLIGENCE,
  STEAM_INTELLIGENCE,
  WATER_TREATMENT_INTELLIGENCE,
} from "@/features/boiler-health/data/boiler-health-data";
import { runCombustionIntelligence } from "@/features/engineering-disciplines/combustion";
import { runBoilerHealthTimeline } from "@/features/engineering-health/history";
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";
import { runActionCenter } from "@/shared/action-center";
import { runCrossDisciplineCorrelation } from "@/shared/cross-discipline-correlation";
import { runEngineeringOpportunity } from "@/shared/engineering-opportunity";
import { runExecutiveDecisionCard } from "@/shared/executive-decision-card";
import { mapToMissionControl as mapExecutiveToMissionControl } from "@/shared/executive-decision-card/mapping";
import { buildEngineeringExplanation } from "@/shared/explainability";
import { runFleetIntelligence } from "@/shared/fleet-intelligence";
import { mapToMissionControl as mapFleetToMissionControl } from "@/shared/fleet-intelligence/mapping";
import { runOperationalPriority } from "@/shared/operational-priority";
import { mapToMissionControl as mapPriorityToMissionControl } from "@/shared/operational-priority/mapping";
import { mapToMissionControl as mapOpportunityToMissionControl } from "@/shared/engineering-opportunity/mapping";
import { mapToMissionControl as mapSituationToMissionControl } from "@/shared/situation-awareness/mapping";
import { mapToMissionControl as mapRiskToMissionControl } from "@/shared/risk-radar/mapping";
import { mapToMissionControl as mapActionToMissionControl } from "@/shared/action-center/mapping";
import { mapToMissionControlReasoning } from "@/shared/root-cause-reasoning/mapping";
import { runRootCauseReasoning } from "@/shared/root-cause-reasoning";
import { runRiskRadar } from "@/shared/risk-radar";
import { runSituationAwareness } from "@/shared/situation-awareness";

const EQUIPMENT_ID = "BLR-B-002";
const BOILER_NAME = "Boiler B";
const PLANT_ID = "plant-boiler-house-001";

export type MissionControlEvidenceTab =
  | "overview"
  | "health"
  | "timeline"
  | "forecast"
  | "correlation"
  | "root-cause"
  | "recommendation"
  | "priority"
  | "opportunity"
  | "situation"
  | "risk"
  | "action-queue"
  | "executive-summary";

export type MissionControlPipelineResult = {
  generatedAt: string;
  boilerHealth: ReturnType<typeof runBoilerHealthIndex>;
  timeline: ReturnType<typeof runBoilerHealthTimeline>;
  correlation: ReturnType<typeof runCrossDisciplineCorrelation>;
  rootCause: ReturnType<typeof runRootCauseReasoning>;
  operationalPriority: ReturnType<typeof runOperationalPriority>;
  engineeringOpportunity: ReturnType<typeof runEngineeringOpportunity>;
  executiveDecisionCard: ReturnType<typeof runExecutiveDecisionCard>;
  situationAwareness: ReturnType<typeof runSituationAwareness>;
  riskRadar: ReturnType<typeof runRiskRadar>;
  actionCenter: ReturnType<typeof runActionCenter>;
  fleetIntelligence: ReturnType<typeof runFleetIntelligence>;
  explanation: ReturnType<typeof buildEngineeringExplanation>;
  executiveView: ReturnType<typeof mapExecutiveToMissionControl>;
  priorityView: ReturnType<typeof mapPriorityToMissionControl>;
  opportunityView: ReturnType<typeof mapOpportunityToMissionControl>;
  situationView: ReturnType<typeof mapSituationToMissionControl>;
  riskView: ReturnType<typeof mapRiskToMissionControl>;
  actionView: ReturnType<typeof mapActionToMissionControl>;
  fleetView: ReturnType<typeof mapFleetToMissionControl>;
  reasoningView: ReturnType<typeof mapToMissionControlReasoning>;
};

let cachedPipeline: MissionControlPipelineResult | null = null;

function formatLastUpdate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function buildPipeline(): MissionControlPipelineResult {
  const combustion = runCombustionIntelligence({ equipmentId: EQUIPMENT_ID });
  const feedwater = FEEDWATER_INTELLIGENCE;
  const steam = STEAM_INTELLIGENCE;
  const waterTreatment = WATER_TREATMENT_INTELLIGENCE;

  const boilerHealth = runBoilerHealthIndex({
    equipmentId: EQUIPMENT_ID,
    boilerName: BOILER_NAME,
  });

  const timeline = runBoilerHealthTimeline(boilerHealth, { range: "7-days" });
  const forecast = timeline.forecast;

  const correlation = runCrossDisciplineCorrelation({
    equipmentId: EQUIPMENT_ID,
    boilerName: BOILER_NAME,
    combustion,
    feedwater,
    steam,
    waterTreatment,
    boilerHealth,
    plantId: PLANT_ID,
  });

  const rootCause = runRootCauseReasoning({
    equipmentId: EQUIPMENT_ID,
    boilerName: BOILER_NAME,
    combustion,
    feedwater,
    steam,
    waterTreatment,
    crossDisciplineCorrelation: correlation,
    timeline,
    plantId: PLANT_ID,
  });

  const recommendations = rootCause.recommendedActions;

  const operationalPriority = runOperationalPriority({
    boilerHealth,
    recommendations,
    rootCauseReasoning: rootCause,
    crossDisciplineCorrelation: correlation,
    timeline,
    forecast,
    signals: boilerHealth.signals,
    plantId: PLANT_ID,
  });

  const engineeringOpportunity = runEngineeringOpportunity({
    boilerHealth,
    operationalPriority,
    recommendations,
    rootCauseReasoning: rootCause,
    crossDisciplineCorrelation: correlation,
    timeline,
    forecast,
    signals: boilerHealth.signals,
    plantId: PLANT_ID,
  });

  const executiveDecisionCard = runExecutiveDecisionCard({
    boilerHealth,
    operationalPriority,
    engineeringOpportunity,
    rootCauseReasoning: rootCause,
    crossDisciplineCorrelation: correlation,
    timeline,
    forecast,
    signals: boilerHealth.signals,
    recommendations,
    plantId: PLANT_ID,
  });

  const situationAwareness = runSituationAwareness({
    executiveDecisionCard,
    operationalPriority,
    engineeringOpportunity,
    boilerHealth,
    timeline,
    forecast,
    signals: boilerHealth.signals,
    crossDisciplineCorrelation: correlation,
    plantId: PLANT_ID,
  });

  const riskRadar = runRiskRadar({
    boilerHealth,
    timeline,
    forecast,
    situationAwareness,
    operationalPriority,
    engineeringOpportunity,
    crossDisciplineCorrelation: correlation,
    rootCauseReasoning: rootCause,
    executiveDecisionCard,
    signals: boilerHealth.signals,
    plantId: PLANT_ID,
  });

  const actionCenter = runActionCenter({
    operationalPriority,
    engineeringOpportunity,
    riskRadar,
    situationAwareness,
    executiveDecisionCard,
    recommendationBundle: {
      equipmentId: EQUIPMENT_ID,
      recommendations,
    },
    signals: boilerHealth.signals,
    timeline,
    forecast,
    plantId: PLANT_ID,
  });

  const fleetIntelligence = runFleetIntelligence({
    plantId: PLANT_ID,
    plantName: "Boiler House",
    timestamp: boilerHealth.timestamp,
    fleetSteamDemand: steam.overallScore ? 42.8 : null,
    boilers: [
      {
        equipmentId: EQUIPMENT_ID,
        boilerName: BOILER_NAME,
        boilerHealth,
        timeline,
        forecast,
        operationalPriority,
        engineeringOpportunity,
        executiveDecisionCard,
        situationAwareness,
        riskRadar,
        actionCenter,
        productionSnapshot: {
          currentSteamProduction: 42.8,
          productionCapacity: 45,
          efficiencyScore: boilerHealth.overallHealthScore,
          unit: "t/h",
        },
      },
    ],
  });

  const explanation = buildEngineeringExplanation({
    rootCauseReasoning: rootCause,
    crossDisciplineCorrelation: correlation,
    boilerHealth,
    recommendations,
    signals: boilerHealth.signals,
    plantId: PLANT_ID,
  });

  return {
    generatedAt: boilerHealth.timestamp,
    boilerHealth,
    timeline,
    correlation,
    rootCause,
    operationalPriority,
    engineeringOpportunity,
    executiveDecisionCard,
    situationAwareness,
    riskRadar,
    actionCenter,
    fleetIntelligence,
    explanation,
    executiveView: mapExecutiveToMissionControl(executiveDecisionCard),
    priorityView: mapPriorityToMissionControl(operationalPriority),
    opportunityView: mapOpportunityToMissionControl(engineeringOpportunity),
    situationView: mapSituationToMissionControl(situationAwareness),
    riskView: mapRiskToMissionControl(riskRadar),
    actionView: mapActionToMissionControl(actionCenter),
    fleetView: mapFleetToMissionControl(fleetIntelligence),
    reasoningView: mapToMissionControlReasoning(rootCause),
  };
}

export function getMissionControlPipelineOrchestrator(
  forceRefresh = false
): MissionControlPipelineResult {
  if (!cachedPipeline || forceRefresh) {
    cachedPipeline = buildPipeline();
  }
  return cachedPipeline;
}

export function refreshMissionControlPipelineOrchestrator(): MissionControlPipelineResult {
  return getMissionControlPipelineOrchestrator(true);
}

export function getMissionControlPipelineLastUpdate(
  pipeline = getMissionControlPipelineOrchestrator()
): string {
  return formatLastUpdate(pipeline.generatedAt);
}

export function getMissionControlEvidenceSnapshot(): MissionControlPipelineResult {
  return getMissionControlPipelineOrchestrator();
}
