/**
 * Maps Steam Intelligence to Mission Control dashboard contracts.
 */

import type { IRecommendation } from "@/shared/interfaces";

import type { SteamIntelligenceResult } from "./types";

export type SteamDashboardSummary = {
  disciplineId: "steam";
  steamHealthScore: number;
  steamGrade: string;
  steamStatus: string;
  steamTrend: "up" | "down" | "stable";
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

export function mapSteamToDashboardSummary(result: SteamIntelligenceResult): SteamDashboardSummary {
  return {
    disciplineId: "steam",
    steamHealthScore: result.overallScore,
    steamGrade: result.overallGrade,
    steamStatus: result.overallStatus,
    steamTrend: deriveTrend(result.overallStatus),
    topFinding: result.engineeringSummary.topFindings[0] ?? result.engineeringSummary.mostProbableEngineeringIssue,
    topRecommendation: result.recommendationSummary.primaryAction,
    priority: result.recommendationSummary.priority,
    openAnalysisRoute: `/boiler?discipline=steam&openEvidence=true`,
    signalCount: result.engineeringSignals.length,
  };
}

export function mapSteamToRecommendation(result: SteamIntelligenceResult): IRecommendation {
  return {
    observation: result.engineeringSummary.overallSteamCondition,
    possibleRootCause: result.engineeringSummary.mostProbableEngineeringIssue,
    confidenceScore: result.confidence,
    recommendedAction: result.recommendationSummary.primaryAction,
  };
}
