/**
 * Maps Water Treatment Intelligence to Mission Control dashboard contracts.
 */

import type { IRecommendation } from "@/shared/interfaces";

import type { WaterTreatmentIntelligenceResult } from "./types";

export type WaterTreatmentDashboardSummary = {
  disciplineId: "water-treatment";
  waterTreatmentHealthScore: number;
  waterTreatmentGrade: string;
  waterTreatmentStatus: string;
  waterTreatmentTrend: "up" | "down" | "stable";
  topFinding: string;
  topRecommendation: string;
  priority: string;
  openAnalysisRoute: string;
  signalCount: number;
};

function deriveTrend(status: string): "up" | "down" | "stable" {
  if (status === "excellent" || status === "healthy") return "up";
  if (status === "warning" || status === "critical") return "down";
  return "stable";
}

export function mapWaterTreatmentToDashboardSummary(
  result: WaterTreatmentIntelligenceResult
): WaterTreatmentDashboardSummary {
  return {
    disciplineId: "water-treatment",
    waterTreatmentHealthScore: result.overallScore,
    waterTreatmentGrade: result.overallGrade,
    waterTreatmentStatus: result.overallStatus,
    waterTreatmentTrend: deriveTrend(result.overallStatus),
    topFinding:
      result.engineeringSummary.topFindings[0] ??
      result.engineeringSummary.mostProbableEngineeringIssue,
    topRecommendation: result.recommendationSummary.primaryAction,
    priority: result.recommendationSummary.priority,
    openAnalysisRoute: `/boiler?discipline=water-treatment&openEvidence=true`,
    signalCount: result.engineeringSignals.length,
  };
}

export function mapWaterTreatmentToRecommendation(
  result: WaterTreatmentIntelligenceResult
): IRecommendation {
  return {
    observation: result.engineeringSummary.overallWaterTreatmentCondition,
    possibleRootCause: result.engineeringSummary.mostProbableEngineeringIssue,
    confidenceScore: result.confidence,
    recommendedAction: result.recommendationSummary.primaryAction,
  };
}
