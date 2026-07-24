/**
 * Maps Feedwater Intelligence to Mission Control dashboard contracts.
 * No layout changes — data contracts only.
 */

import type { IRecommendation } from "@/shared/interfaces";

import type { FeedwaterIntelligenceResult } from "./types";

export type FeedwaterDashboardSummary = {
  disciplineId: "feedwater";
  feedwaterHealthScore: number;
  feedwaterGrade: string;
  feedwaterStatus: string;
  feedwaterTrend: "up" | "down" | "stable";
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

export function mapFeedwaterToDashboardSummary(
  result: FeedwaterIntelligenceResult
): FeedwaterDashboardSummary {
  return {
    disciplineId: "feedwater",
    feedwaterHealthScore: result.overallScore,
    feedwaterGrade: result.overallGrade,
    feedwaterStatus: result.overallStatus,
    feedwaterTrend: deriveTrend(result.overallStatus),
    topFinding:
      result.engineeringSummary.topFindings[0] ??
      result.engineeringSummary.mostProbableEngineeringIssue,
    topRecommendation: result.recommendationSummary.primaryAction,
    priority: result.recommendationSummary.priority,
    openAnalysisRoute: `/boiler?discipline=feedwater&openEvidence=true`,
    signalCount: result.engineeringSignals.length,
  };
}

export function mapFeedwaterToRecommendation(
  result: FeedwaterIntelligenceResult
): IRecommendation {
  return {
    observation: result.engineeringSummary.overallFeedwaterCondition,
    possibleRootCause: result.engineeringSummary.mostProbableEngineeringIssue,
    confidenceScore: result.confidence,
    recommendedAction: result.recommendationSummary.primaryAction,
  };
}
