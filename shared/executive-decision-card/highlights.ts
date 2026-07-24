/**
 * Executive highlights builder — aggregates top items from decision layers.
 */

import type { BusinessImpactEstimate } from "../business/impact-types";
import type { EngineeringOpportunityResult } from "../engineering-opportunity";
import type { OperationalPriorityResult } from "../operational-priority";
import type { RootCauseReasoningResult } from "../root-cause-reasoning";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { ExecutiveHighlight } from "./types";

export type CollectedHighlights = {
  highlights: ExecutiveHighlight;
  topPriority: string | null;
  topOpportunity: string | null;
  topRisk: string | null;
  topRootCause: string | null;
  topBusinessImpact: string | null;
  recommendedTodayAction: string | null;
  topRecommendations: string[];
  topOpportunities: string[];
  topEvidence: string[];
  keySignals: string[];
};

export function collectHighlights(
  boilerHealth: BoilerHealthResult,
  operationalPriority: OperationalPriorityResult,
  engineeringOpportunity: EngineeringOpportunityResult,
  rootCauseReasoning?: RootCauseReasoningResult,
  businessImpacts?: BusinessImpactEstimate[]
): CollectedHighlights {
  const topPriority = operationalPriority.topPriority?.title ?? null;
  const topOpportunity =
    engineeringOpportunity.topOpportunity?.title ?? null;
  const topRisk =
    operationalPriority.topRisk?.title ??
    `${boilerHealth.highestRisk.category} risk (${boilerHealth.highestRisk.level})`;
  const topRootCause =
    rootCauseReasoning?.overallRootCause &&
    rootCauseReasoning.overallRootCause !== "none"
      ? rootCauseReasoning.overallRootCause
      : null;

  const topBusinessImpact = selectTopBusinessImpact(
    boilerHealth.businessImpactSummary,
    operationalPriority.businessPriority.summary,
    engineeringOpportunity.estimatedBusinessValue.summary,
    businessImpacts
  );

  const recommendedTodayAction =
    operationalPriority.todayActions[0]?.recommendedAction ??
    operationalPriority.topPriority?.recommendedAction ??
    engineeringOpportunity.topOpportunity?.recommendedAction ??
    boilerHealth.priorityActions[0]?.action ??
    null;

  const topOwner =
    operationalPriority.topPriority?.owner ??
    engineeringOpportunity.topOpportunity?.owner ??
    operationalPriority.ownerAssignments[0]?.owner ??
    null;

  const highlights: ExecutiveHighlight = {
    topPriority,
    topOpportunity,
    topRisk,
    topRootCause,
    topBusinessImpact,
    topAction: recommendedTodayAction,
    topOwner,
    confidence: 0,
  };

  const topRecommendations = [
    ...operationalPriority.priorityQueue.slice(0, 3).map((i) => i.title),
    ...(rootCauseReasoning?.recommendedActions.slice(0, 2).map((r) => r.title) ?? []),
  ].slice(0, 5);

  const topOpportunities = engineeringOpportunity.opportunityQueue
    .slice(0, 5)
    .map((i) => i.title);

  const topEvidence = collectEvidence(
    operationalPriority,
    engineeringOpportunity,
    rootCauseReasoning,
    boilerHealth
  );

  const keySignals = boilerHealth.signals
    .slice(0, 6)
    .map((s) => s.signalCode || s.title || s.id);

  return {
    highlights,
    topPriority,
    topOpportunity,
    topRisk,
    topRootCause,
    topBusinessImpact,
    recommendedTodayAction,
    topRecommendations,
    topOpportunities,
    topEvidence,
    keySignals,
  };
}

function selectTopBusinessImpact(
  healthImpact: BusinessImpactEstimate,
  prioritySummary: string,
  opportunitySummary: string,
  extraImpacts?: BusinessImpactEstimate[]
): string {
  if (healthImpact.severityLabel === "Critical" || healthImpact.severityLabel === "High") {
    return healthImpact.summary;
  }
  if (prioritySummary && !prioritySummary.includes("Routine")) {
    return prioritySummary;
  }
  if (opportunitySummary && opportunitySummary.includes("opportunity")) {
    return opportunitySummary;
  }
  const extra = extraImpacts?.find(
    (i) => i.severityLabel === "High" || i.severityLabel === "Critical"
  );
  if (extra) return extra.summary;
  return healthImpact.summary;
}

function collectEvidence(
  operationalPriority: OperationalPriorityResult,
  engineeringOpportunity: EngineeringOpportunityResult,
  rootCauseReasoning: RootCauseReasoningResult | undefined,
  boilerHealth: BoilerHealthResult
): string[] {
  const evidence: string[] = [];

  if (operationalPriority.topPriority?.relatedEvidence) {
    evidence.push(...operationalPriority.topPriority.relatedEvidence);
  }
  if (engineeringOpportunity.topOpportunity?.relatedEvidence) {
    evidence.push(...engineeringOpportunity.topOpportunity.relatedEvidence);
  }
  if (rootCauseReasoning?.supportingEvidence) {
    evidence.push(
      ...rootCauseReasoning.supportingEvidence.slice(0, 3).map((e) => e.label)
    );
  }
  if (boilerHealth.evidencePackage.priorityActions) {
    evidence.push(...boilerHealth.evidencePackage.priorityActions.slice(0, 2));
  }

  return [...new Set(evidence)].slice(0, 8);
}
