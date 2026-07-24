/**
 * Maps Boiler Health Result to Mission Control dashboard contracts.
 */

import type { IPlantHealth, IRecommendation } from "@/shared/interfaces";

import {
  formatHealthBadgeLabel,
  mapHealthStatusToUiStatus,
} from "./health-badge";
import type { BoilerHealthResult } from "./types";

export type DashboardHealthSummary = {
  plantHealthBoiler: IPlantHealth;
  jarvisRecommendation: IRecommendation;
  topFinding: string;
  topAction: string;
  healthBadgeLabel: string;
  healthGrade: string;
  openAnalysisRoute: string;
};

export function mapBoilerHealthToDashboard(
  result: BoilerHealthResult
): DashboardHealthSummary {
  return {
    plantHealthBoiler: {
      id: "boiler",
      label: `${result.boilerName} Health`,
      score: result.overallHealthScore,
      status: mapHealthStatusToUiStatus(result.healthStatus),
    },
    jarvisRecommendation: {
      observation: result.executiveSummary.narrative,
      possibleRootCause: result.executiveSummary.primaryDegradation,
      confidenceScore: result.confidenceScore,
      recommendedAction:
        result.priorityActions[0]?.action ??
        result.executiveSummary.recommendedFocus,
    },
    topFinding: result.topFindings[0] ?? result.executiveSummary.primaryDegradation,
    topAction:
      result.priorityActions[0]?.action ??
      result.executiveSummary.recommendedFocus,
    healthBadgeLabel: formatHealthBadgeLabel(result.healthBadge),
    healthGrade: result.healthGrade,
    openAnalysisRoute: `/boiler?health=true&openEvidence=true`,
  };
}

export function mapBoilerHealthToPlantHealthEntry(
  result: BoilerHealthResult
): IPlantHealth {
  return mapBoilerHealthToDashboard(result).plantHealthBoiler;
}

export function mapBoilerHealthToJarvisRecommendation(
  result: BoilerHealthResult
): IRecommendation {
  return mapBoilerHealthToDashboard(result).jarvisRecommendation;
}
