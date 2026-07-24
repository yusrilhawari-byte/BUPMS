/**
 * Normalize discipline and correlation outputs into reasoning context.
 * Consumes discipline outputs only — no formula recalculation.
 */

import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";
import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";
import type { BoilerHealthTimelineResult } from "@/features/engineering-health/history/types";
import type { CrossDisciplineCorrelationResult } from "../cross-discipline-correlation";

import type {
  NormalizedFinding,
  NormalizedReasoningContext,
  ReasoningDisciplineId,
  RootCauseReasoningInput,
} from "./types";

function isDegradedSignal(signal: string): boolean {
  return signal === "degraded" || signal === "critical" || signal === "warning";
}

function isHealthySignal(signal: string): boolean {
  return signal === "healthy" || signal === "excellent" || signal === "good";
}

function collectDisciplineFindings(
  disciplineId: ReasoningDisciplineId,
  title: string,
  topFindings: string[],
  capabilityResults: Array<{
    capabilityId: string;
    title: string;
    signal: string;
    observation: string;
    recommendation: string;
  }>
): NormalizedFinding[] {
  const findings: NormalizedFinding[] = [];

  for (const finding of topFindings) {
    findings.push({
      id: `disc-${disciplineId}-${findings.length}`,
      source: "discipline",
      disciplineId,
      title: finding,
      description: finding,
      severity: "medium",
    });
  }

  for (const cap of capabilityResults) {
    if (!isDegradedSignal(cap.signal)) continue;
    findings.push({
      id: `cap-${disciplineId}-${cap.capabilityId}`,
      source: "discipline",
      disciplineId,
      title: cap.title,
      description: cap.observation,
      capabilityId: cap.capabilityId,
      severity: cap.signal === "critical" ? "critical" : "high",
    });
  }

  return findings;
}

export function normalizeReasoningInput(
  input: RootCauseReasoningInput
): NormalizedReasoningContext {
  const correlation = input.crossDisciplineCorrelation;
  const equipmentId =
    input.equipmentId ??
    correlation.equipmentId ??
    input.combustion.equipmentId;
  const boilerName =
    input.boilerName ?? correlation.boilerName ?? equipmentId;
  const timestamp =
    input.timestamp ?? correlation.timestamp ?? new Date().toISOString();

  const combustionCaps = input.combustion.capabilityResults;
  const feedwaterCaps = input.feedwater.capabilityResults;
  const steamCaps = input.steam.capabilityResults;
  const waterTreatmentCaps = input.waterTreatment.capabilityResults;

  const allCaps = [
    ...combustionCaps.map((c) => ({ ...c, disciplineId: "combustion" as const })),
    ...feedwaterCaps.map((c) => ({ ...c, disciplineId: "feedwater" as const })),
    ...steamCaps.map((c) => ({ ...c, disciplineId: "steam" as const })),
    ...waterTreatmentCaps.map((c) => ({
      ...c,
      disciplineId: "water-treatment" as const,
    })),
  ];

  const degradedCapabilities = allCaps
    .filter((c) => isDegradedSignal(c.signal))
    .map((c) => ({
      capabilityId: c.capabilityId,
      disciplineId: c.disciplineId,
      title: c.title,
      observation: c.observation,
      recommendation: c.recommendation,
      signal: c.signal,
    }));

  const healthyCapabilities = allCaps
    .filter((c) => isHealthySignal(c.signal))
    .map((c) => c.capabilityId);

  const signalCodes = [
    ...input.combustion.signals.map((s) => s.signalCode),
    ...input.feedwater.engineeringSignals.map((s) => s.signalCode),
    ...input.steam.engineeringSignals.map((s) => s.signalCode),
    ...input.waterTreatment.engineeringSignals.map((s) => s.signalCode),
    ...correlation.publishedSignals.map((s) => s.signalCode),
  ];

  const disciplineFindings = [
    ...collectDisciplineFindings(
      "combustion",
      "Combustion Intelligence",
      input.combustion.engineeringSummary.topFindings,
      combustionCaps
    ),
    ...collectDisciplineFindings(
      "feedwater",
      "Feedwater Intelligence",
      input.feedwater.engineeringSummary.topFindings,
      feedwaterCaps
    ),
    ...collectDisciplineFindings(
      "steam",
      "Steam Intelligence",
      input.steam.engineeringSummary.topFindings,
      steamCaps
    ),
    ...collectDisciplineFindings(
      "water-treatment",
      "Water Treatment Intelligence",
      input.waterTreatment.engineeringSummary.topFindings,
      waterTreatmentCaps
    ),
  ];

  const correlationFindings = correlation.findings.map((f) => ({
    id: f.id,
    source: "correlation" as const,
    title: f.title,
    description: f.finding,
    correlationRuleId: f.ruleId,
    severity:
      f.priority === "immediate" || f.priority === "high"
        ? ("high" as const)
        : ("medium" as const),
  }));

  const signalFindings: NormalizedFinding[] = correlation.publishedSignals.map(
    (s, i) => ({
      id: `signal-${i}`,
      source: "signal",
      title: s.title,
      description: s.description,
      signalCode: s.signalCode,
      severity: s.severity === "critical" ? "critical" : "medium",
    })
  );

  const historicalTrend = input.timeline
    ? `${input.timeline.trend.direction} (${input.timeline.trend.deltaPercent}% over ${input.timeline.trend.periodLabel})`
    : undefined;

  const forecastDirection = input.timeline
    ? `${input.timeline.forecast.forecastStatus} — ${input.timeline.forecast.interpretation}`
    : undefined;

  return {
    equipmentId,
    boilerName,
    timestamp,
    findings: [...disciplineFindings, ...correlationFindings, ...signalFindings],
    signalCodes: [...new Set(signalCodes)],
    degradedCapabilities,
    healthyCapabilities,
    correlationFindings: correlation.findings,
    correlationRootCauses: correlation.findings.map((f) => f.rootCauseLabel),
    disciplineScores: {
      combustion: input.combustion.overallScore,
      feedwater: input.feedwater.overallScore,
      steam: input.steam.overallScore,
      "water-treatment": input.waterTreatment.overallScore,
    },
    disciplineConfidences: {
      combustion: input.combustion.confidence,
      feedwater: input.feedwater.confidence,
      steam: input.steam.confidence,
      "water-treatment": input.waterTreatment.confidence,
    },
    aggregatedBusinessImpact: correlation.aggregatedBusinessImpact,
    historicalTrend,
    forecastDirection,
  };
}

export function mapToMissionControlReasoning(
  result: import("./types").RootCauseReasoningResult
) {
  return {
    equipmentId: result.equipmentId,
    boilerName: result.boilerName,
    overallRootCause: result.overallRootCause,
    confidence: result.confidenceLevel,
    topActions: result.recommendedActions.slice(0, 3).map((a) => a.title),
    verificationCount: result.verificationPlan.length,
    businessImpactSummary: result.businessImpact.summary,
  };
}

export function mapToEvidenceDrawer(
  result: import("./types").RootCauseReasoningResult
) {
  return {
    supportingEvidence: result.supportingEvidence,
    contradictingEvidence: result.contradictingEvidence,
    reasoningTrace: result.reasoningTrace,
    relatedCapabilities: result.relatedCapabilities,
    relatedKpis: result.relatedKpis,
  };
}

export function mapToHistorian(
  result: import("./types").RootCauseReasoningResult
) {
  return result.historianMetadata;
}

export function mapToDigitalTwin(
  result: import("./types").RootCauseReasoningResult
) {
  return result.digitalTwinMetadata;
}

export function mapToPlanner(
  result: import("./types").RootCauseReasoningResult
) {
  return result.plannerMetadata;
}

export function mapToCmms(
  result: import("./types").RootCauseReasoningResult
) {
  return {
    workOrderCandidates: result.plannerMetadata.workOrderCandidates,
    verificationPlan: result.verificationPlan,
    priority: result.confidenceLevel,
  };
}

export function mapToReports(
  result: import("./types").RootCauseReasoningResult
) {
  return {
    observedProblems: result.reasoningChains.map((c) => c.observedProblem),
    rootCauses: result.reasoningChains.map((c) => c.mostProbableCause),
    confidenceBreakdown: result.confidenceBreakdown,
    businessImpact: result.businessImpact,
  };
}

export function extractTimelineContext(
  timeline?: BoilerHealthTimelineResult
): { historicalTrend?: string; forecastDirection?: string } {
  if (!timeline) return {};
  return {
    historicalTrend: `${timeline.trend.direction} (${timeline.trend.deltaPercent}%)`,
    forecastDirection: timeline.forecast.forecastStatus,
  };
}
