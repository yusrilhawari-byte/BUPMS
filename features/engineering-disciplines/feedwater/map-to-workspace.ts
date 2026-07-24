/**
 * Maps Feedwater Intelligence to Boiler Workspace data contracts.
 * No layout changes — data contracts only.
 */

import type { HealthBreakdownItem } from "@/features/boiler-health/types";
import type { HealthStatus } from "@/shared/interfaces";

import type { FeedwaterIntelligenceResult } from "./types";

function mapStatus(status: string): HealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "warning";
  return "healthy";
}

export type FeedwaterWorkspaceData = {
  overview: {
    score: number;
    grade: string;
    status: string;
    condition: string;
    confidence: number;
    confidenceLevel: string;
  };
  capabilityBreakdown: HealthBreakdownItem[];
  engineeringFindings: string[];
  evidenceRoute: string;
  openAnalysisRoute: string;
};

export function mapFeedwaterToWorkspaceBreakdown(
  result: FeedwaterIntelligenceResult
): HealthBreakdownItem {
  return {
    id: "feedwater",
    label: "Feedwater",
    score: result.overallScore,
    status: mapStatus(result.overallStatus),
  };
}

export function mapFeedwaterToWorkspace(
  result: FeedwaterIntelligenceResult
): FeedwaterWorkspaceData {
  return {
    overview: {
      score: result.overallScore,
      grade: result.overallGrade,
      status: result.overallStatus,
      condition: result.engineeringSummary.overallFeedwaterCondition,
      confidence: result.confidence,
      confidenceLevel: result.confidenceLevel,
    },
    capabilityBreakdown: result.capabilityResults.map((c) => ({
      id: c.capabilityId,
      label: c.title,
      score: c.performanceScore,
      status: mapStatus(c.status),
    })),
    engineeringFindings: result.evidenceSummary.engineeringFindings,
    evidenceRoute: `/boiler?discipline=feedwater&openEvidence=true`,
    openAnalysisRoute: `/boiler?discipline=feedwater&openEvidence=true`,
  };
}
