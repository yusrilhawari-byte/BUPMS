/**
 * Maps Water Treatment Intelligence to Boiler Workspace data contracts.
 */

import type { HealthBreakdownItem } from "@/features/boiler-health/types";
import type { HealthStatus } from "@/shared/interfaces";

import type { WaterTreatmentIntelligenceResult } from "./types";

function mapStatus(status: string): HealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning" || status === "attention") return "warning";
  return "healthy";
}

export type WaterTreatmentWorkspaceData = {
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

export function mapWaterTreatmentToWorkspaceBreakdown(
  result: WaterTreatmentIntelligenceResult
): HealthBreakdownItem {
  return {
    id: "water-treatment",
    label: "Water Treatment",
    score: result.overallScore,
    status: mapStatus(result.overallStatus),
  };
}

export function mapWaterTreatmentToWorkspace(
  result: WaterTreatmentIntelligenceResult
): WaterTreatmentWorkspaceData {
  return {
    overview: {
      score: result.overallScore,
      grade: result.overallGrade,
      status: result.overallStatus,
      condition: result.engineeringSummary.overallWaterTreatmentCondition,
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
    evidenceRoute: `/boiler?discipline=water-treatment&openEvidence=true`,
    openAnalysisRoute: `/boiler?discipline=water-treatment&openEvidence=true`,
  };
}
