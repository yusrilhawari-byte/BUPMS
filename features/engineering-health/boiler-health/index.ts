/**
 * Boiler Health Index — executive engineering orchestrator.
 *
 * Consumes Engineering Discipline Results only. Never calculates raw formulas.
 *
 * Pipeline: Collect Disciplines → Weight → Score → Executive Summary → Risk → Actions → Evidence
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import { getActiveHealthDisciplines } from "@/features/engineering-health/registry";
import { runCombustionIntelligence } from "@/features/engineering-disciplines/combustion";
import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import {
  runFeedwaterIntelligence,
  mapFeedwaterToHealthDiscipline,
} from "@/features/engineering-disciplines/feedwater";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";
import {
  runSteamIntelligence,
  mapSteamToHealthDiscipline,
} from "@/features/engineering-disciplines/steam";
import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import {
  runWaterTreatmentIntelligence,
  mapWaterTreatmentToHealthDiscipline,
} from "@/features/engineering-disciplines/water-treatment";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";

import {
  aggregateConfidenceScore,
  deriveConfidenceLevel,
} from "./confidence";
import {
  buildEvidenceLinks,
  buildExecutiveEvidencePackage,
} from "./evidence";
import { buildExecutiveSummary } from "./executive-summary";
import { buildHealthBadge } from "./health-badge";
import { BOILER_HEALTH_METADATA } from "./metadata";
import {
  buildPriorityActions,
  buildPriorityActionsFromCombustion,
  buildPriorityActionsFromFeedwater,
  buildPriorityActionsFromSteam,
  buildPriorityActionsFromWaterTreatment,
} from "./recommendation-priority";
import { getBoilerHealthDisciplineWeight } from "./registry";
import {
  assessCombustionRisk,
  assessFeedwaterRisk,
  assessSteamRisk,
  assessWaterTreatmentRisk,
  deriveRiskFromHealthStatus,
  selectHighestRisk,
} from "./risk";
import {
  calculateOverallHealthScore,
  deriveHealthGrade,
  deriveHealthStatus,
  mapDisciplineStatusToHealthStatus,
} from "./scoring";
import { applyDisciplineWeights } from "./weighting";
import type {
  BoilerHealthInput,
  BoilerHealthResult,
  DisciplineScoreEntry,
} from "./types";

function collectCombustionDiscipline(
  equipmentId: string
): CombustionIntelligenceResult {
  return runCombustionIntelligence({ equipmentId });
}

function collectFeedwaterDiscipline(
  equipmentId: string
): FeedwaterIntelligenceResult {
  return runFeedwaterIntelligence({ equipmentId });
}

function collectSteamDiscipline(equipmentId: string): SteamIntelligenceResult {
  return runSteamIntelligence({ equipmentId });
}

function collectWaterTreatmentDiscipline(
  equipmentId: string
): WaterTreatmentIntelligenceResult {
  return runWaterTreatmentIntelligence({ equipmentId });
}

function buildDisciplineScores(
  combustion: CombustionIntelligenceResult,
  feedwater: FeedwaterIntelligenceResult,
  steam: SteamIntelligenceResult,
  waterTreatment: WaterTreatmentIntelligenceResult
): DisciplineScoreEntry[] {
  const activeDisciplines = getActiveHealthDisciplines();
  const scores: DisciplineScoreEntry[] = [];

  for (const registration of activeDisciplines) {
    if (registration.disciplineId === "combustion") {
      scores.push({
        disciplineId: "combustion",
        title: registration.title,
        score: combustion.overallScore,
        status: mapDisciplineStatusToHealthStatus(combustion.overallStatus),
        weight: getBoilerHealthDisciplineWeight("combustion"),
        confidence: combustion.confidence,
      });
    }
    if (registration.disciplineId === "feedwater") {
      scores.push(mapFeedwaterToHealthDiscipline(feedwater));
    }
    if (registration.disciplineId === "steam") {
      scores.push(mapSteamToHealthDiscipline(steam));
    }
    if (registration.disciplineId === "water-treatment") {
      scores.push(mapWaterTreatmentToHealthDiscipline(waterTreatment));
    }
  }

  return applyDisciplineWeights(scores);
}

function aggregateBusinessImpact(
  combustion: CombustionIntelligenceResult,
  feedwater: FeedwaterIntelligenceResult,
  steam: SteamIntelligenceResult,
  waterTreatment: WaterTreatmentIntelligenceResult
): BusinessImpactEstimate {
  const impacts = [
    combustion.businessImpactSummary,
    feedwater.businessImpactSummary,
    steam.businessImpactSummary,
    waterTreatment.businessImpactSummary,
  ];
  const severityOrder = ["Low", "Moderate", "High", "Critical"] as const;

  const maxSeverity = impacts
    .map((i) => i.severityLabel)
    .sort((a, b) => severityOrder.indexOf(b) - severityOrder.indexOf(a))[0];

  const dailyCost = impacts.reduce((s, i) => s + (i.dailyCostEstimate ?? 0), 0);
  const monthlyCost = impacts.reduce((s, i) => s + (i.monthlyCostEstimate ?? 0), 0);
  const annualProjection = impacts.reduce((s, i) => s + (i.annualProjection ?? 0), 0);

  return {
    severityLabel: maxSeverity,
    summary: impacts.map((i) => i.summary).join(" ").trim(),
    resourceImpacts: impacts.flatMap((i) => i.resourceImpacts),
    dailyCostEstimate: dailyCost > 0 ? dailyCost : null,
    monthlyCostEstimate: monthlyCost > 0 ? monthlyCost : null,
    annualProjection: annualProjection > 0 ? annualProjection : null,
    currency: combustion.businessImpactSummary.currency,
    isPlaceholder: impacts.some((i) => i.isPlaceholder),
  };
}

function collectTopFindings(
  combustion: CombustionIntelligenceResult,
  feedwater: FeedwaterIntelligenceResult,
  steam: SteamIntelligenceResult,
  waterTreatment: WaterTreatmentIntelligenceResult
): string[] {
  const findings = [
    ...combustion.engineeringSummary.topFindings,
    ...feedwater.engineeringSummary.topFindings,
    ...steam.engineeringSummary.topFindings,
    ...waterTreatment.engineeringSummary.topFindings,
  ];

  for (const tag of [
    ...combustion.correlationTags,
    ...feedwater.correlationTags,
    ...steam.correlationTags,
    ...waterTreatment.correlationTags,
  ]) {
    if (!findings.includes(tag.label)) {
      findings.push(tag.label);
    }
  }

  if (findings.length === 0) {
    findings.push(
      "Combustion, feedwater, steam, and water treatment operating within engineering targets."
    );
  }

  return findings.slice(0, 5);
}

export function runBoilerHealthIndex(
  input: BoilerHealthInput = {}
): BoilerHealthResult {
  const equipmentId = input.equipmentId ?? "BLR-B-002";
  const boilerName = input.boilerName ?? "Boiler B";
  const timestamp = input.timestamp ?? new Date().toISOString();

  const combustion = collectCombustionDiscipline(equipmentId);
  const feedwater = collectFeedwaterDiscipline(equipmentId);
  const steam = collectSteamDiscipline(equipmentId);
  const waterTreatment = collectWaterTreatmentDiscipline(equipmentId);
  const disciplineScores = buildDisciplineScores(
    combustion,
    feedwater,
    steam,
    waterTreatment
  );
  const overallHealthScore = calculateOverallHealthScore(disciplineScores);
  const healthStatus = deriveHealthStatus(overallHealthScore);
  const healthGrade = deriveHealthGrade(overallHealthScore);
  const healthBadge = buildHealthBadge(overallHealthScore);
  const topFindings = collectTopFindings(
    combustion,
    feedwater,
    steam,
    waterTreatment
  );

  const combustionRisks = assessCombustionRisk(combustion);
  const feedwaterRisks = assessFeedwaterRisk(feedwater);
  const steamRisks = assessSteamRisk(steam);
  const waterTreatmentRisks = assessWaterTreatmentRisk(waterTreatment);
  const allRisks = [
    ...combustionRisks,
    ...feedwaterRisks,
    ...steamRisks,
    ...waterTreatmentRisks,
  ];
  const highestRisk =
    allRisks.length > 0
      ? selectHighestRisk(allRisks)
      : deriveRiskFromHealthStatus(healthStatus);

  const priorityActions = buildPriorityActions([
    buildPriorityActionsFromCombustion(combustion),
    buildPriorityActionsFromFeedwater(feedwater),
    buildPriorityActionsFromSteam(steam),
    buildPriorityActionsFromWaterTreatment(waterTreatment),
  ]);

  const confidenceScore = aggregateConfidenceScore(disciplineScores);
  const confidence = deriveConfidenceLevel(confidenceScore);
  const businessImpactSummary = aggregateBusinessImpact(
    combustion,
    feedwater,
    steam,
    waterTreatment
  );
  const engineeringContext =
    combustion.engineeringContext ??
    feedwater.engineeringContext ??
    steam.engineeringContext ??
    waterTreatment.engineeringContext;

  const executiveSummary = buildExecutiveSummary(
    boilerName,
    overallHealthScore,
    healthStatus,
    disciplineScores,
    topFindings,
    highestRisk,
    businessImpactSummary.summary
  );

  const partialResult = {
    equipmentId,
    boilerName,
    timestamp,
    overallHealthScore,
    healthStatus,
    healthGrade,
    healthBadge,
    executiveSummary,
    topFindings,
    highestRisk,
    priorityActions,
    confidence,
    confidenceScore,
    disciplineScores,
    businessImpactSummary,
    engineeringContext,
  };

  const evidencePackage = buildExecutiveEvidencePackage(
    partialResult,
    allRisks
  );
  const evidenceLinks = buildEvidenceLinks(
    equipmentId,
    disciplineScores.map((d) => d.disciplineId)
  );

  return {
    ...partialResult,
    evidencePackage,
    evidenceLinks,
    signals: [
      ...combustion.signals,
      ...feedwater.engineeringSignals,
      ...steam.engineeringSignals,
      ...waterTreatment.engineeringSignals,
    ],
  };
}

export { BOILER_HEALTH_METADATA } from "./metadata";
export {
  BOILER_HEALTH_DISCIPLINE_WEIGHTS,
  BOILER_HEALTH_GRADE_THRESHOLDS,
} from "./registry";
export { mapBoilerHealthToDashboard, mapBoilerHealthToJarvisRecommendation, mapBoilerHealthToPlantHealthEntry } from "./map-to-dashboard";
export { mapBoilerHealthToWorkspace } from "./map-to-workspace";
export { mapBoilerHealthToDrawerEvidence } from "./map-to-drawer-evidence";
export type {
  BoilerHealthInput,
  BoilerHealthResult,
  BoilerHealthStatus,
  HealthGrade,
  ConfidenceLevel,
  PriorityAction,
  ExecutiveSummary,
  ExecutiveEvidencePackage,
} from "./types";
