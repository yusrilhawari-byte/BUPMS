/**
 * Engineering risk assessment from discipline results.
 */

import type { CombustionIntelligenceResult } from "@/features/engineering-disciplines/combustion";
import type { FeedwaterIntelligenceResult } from "@/features/engineering-disciplines/feedwater";

import type { SteamIntelligenceResult } from "@/features/engineering-disciplines/steam";
import type { WaterTreatmentIntelligenceResult } from "@/features/engineering-disciplines/water-treatment";

import type { BoilerHealthStatus, RiskAssessment, RiskCategory } from "./types";

export function assessCombustionRisk(
  combustion: CombustionIntelligenceResult
): RiskAssessment[] {
  const risks: RiskAssessment[] = [];
  const coDegraded = combustion.capabilityResults.find(
    (c) => c.capabilityId === "carbon-monoxide" && c.signal === "degraded"
  );

  if (coDegraded) {
    risks.push({
      category: "safety",
      level: "high",
      summary: "Elevated CO indicates incomplete combustion — safety and efficiency risk.",
    });
  }

  if (combustion.overallStatus === "warning" || combustion.overallStatus === "critical") {
    risks.push({
      category: "efficiency",
      level: combustion.overallStatus === "critical" ? "critical" : "high",
      summary: combustion.engineeringSummary.mostProbableIssue,
    });
  }

  risks.push({
    category: "reliability",
    level:
      combustion.overallScore < 70
        ? "high"
        : combustion.overallScore < 80
          ? "medium"
          : "low",
    summary: `Combustion discipline score ${combustion.overallScore}/100 — burner and combustion stability.`,
  });

  risks.push({
    category: "availability",
    level: "low",
    summary: "No immediate availability threat — combustion degradation manageable within shift.",
  });

  risks.push({
    category: "maintainability",
    level:
      combustion.recommendationSummary.priority === "immediate" ? "high" : "medium",
    summary: combustion.recommendationSummary.inspectionPriority,
  });

  return risks;
}

export function assessFeedwaterRisk(
  feedwater: FeedwaterIntelligenceResult
): RiskAssessment[] {
  const risks: RiskAssessment[] = [];
  const makeupDegraded = feedwater.capabilityResults.find(
    (c) => c.capabilityId === "makeup-water-ratio" && c.signal === "degraded"
  );

  if (makeupDegraded) {
    risks.push({
      category: "efficiency",
      level: "high",
      summary: "Elevated makeup water dependency indicates steam loss and energy waste.",
    });
  }

  if (feedwater.overallStatus === "warning" || feedwater.overallStatus === "critical") {
    risks.push({
      category: "reliability",
      level: feedwater.overallStatus === "critical" ? "critical" : "high",
      summary: feedwater.engineeringSummary.mostProbableIssue,
    });
  }

  risks.push({
    category: "efficiency",
    level:
      feedwater.overallScore < 70
        ? "high"
        : feedwater.overallScore < 80
          ? "medium"
          : "low",
    summary: `Feedwater discipline score ${feedwater.overallScore}/100 — thermal and hydraulic conditioning.`,
  });

  if (feedwater.correlationTags.some((t) => t.id === "poor-deaeration")) {
    risks.push({
      category: "reliability",
      level: "medium",
      summary: "Poor deaeration risk — oxygen corrosion and boiler water chemistry impact.",
    });
  }

  return risks;
}

export function assessSteamRisk(steam: SteamIntelligenceResult): RiskAssessment[] {
  const risks: RiskAssessment[] = [];
  const demandDegraded = steam.capabilityResults.find(
    (c) => c.capabilityId === "steam-demand" && c.signal === "degraded"
  );

  if (demandDegraded) {
    risks.push({
      category: "availability",
      level: "high",
      summary: "Steam demand exceeding production indicates capacity limitation risk.",
    });
  }

  if (steam.overallStatus === "warning" || steam.overallStatus === "critical") {
    risks.push({
      category: "efficiency",
      level: steam.overallStatus === "critical" ? "critical" : "high",
      summary: steam.engineeringSummary.mostProbableEngineeringIssue,
    });
  }

  risks.push({
    category: "reliability",
    level:
      steam.overallScore < 70 ? "high" : steam.overallScore < 80 ? "medium" : "low",
    summary: `Steam discipline score ${steam.overallScore}/100 — distribution and utilization stability.`,
  });

  if (steam.correlationTags.some((t) => t.id === "wet-steam-risk")) {
    risks.push({
      category: "safety",
      level: "medium",
      summary: "Wet steam risk — erosion and process quality impact.",
    });
  }

  return risks;
}

export function assessWaterTreatmentRisk(
  waterTreatment: WaterTreatmentIntelligenceResult
): RiskAssessment[] {
  const risks: RiskAssessment[] = [];
  const hardnessDegraded = waterTreatment.capabilityResults.find(
    (c) => c.capabilityId === "water-hardness" && c.signal === "degraded"
  );
  const deaeratorDegraded = waterTreatment.capabilityResults.find(
    (c) => c.capabilityId === "deaerator-water-quality" && c.signal === "degraded"
  );

  if (hardnessDegraded) {
    risks.push({
      category: "reliability",
      level: "high",
      summary:
        "Hardness breakthrough risk — scale formation and tube failure potential.",
    });
  }

  if (deaeratorDegraded) {
    risks.push({
      category: "safety",
      level: "medium",
      summary: "Oxygen ingress risk — corrosion and boiler water chemistry degradation.",
    });
  }

  if (
    waterTreatment.overallStatus === "warning" ||
    waterTreatment.overallStatus === "critical"
  ) {
    risks.push({
      category: "efficiency",
      level:
        waterTreatment.overallStatus === "critical" ? "critical" : "high",
      summary: waterTreatment.engineeringSummary.mostProbableEngineeringIssue,
    });
  }

  risks.push({
    category: "maintainability",
    level:
      waterTreatment.recommendationSummary.priority === "immediate"
        ? "high"
        : "medium",
    summary: waterTreatment.recommendationSummary.inspectionPriority,
  });

  if (waterTreatment.correlationTags.some((t) => t.id === "resin-exhausted")) {
    risks.push({
      category: "availability",
      level: "medium",
      summary: "Resin exhaustion — softener regeneration required before load increase.",
    });
  }

  return risks;
}

export function selectHighestRisk(risks: RiskAssessment[]): RiskAssessment {
  const levelOrder = { critical: 4, high: 3, medium: 2, low: 1 };
  return [...risks].sort((a, b) => levelOrder[b.level] - levelOrder[a.level])[0];
}

export function deriveRiskFromHealthStatus(
  healthStatus: BoilerHealthStatus
): RiskAssessment {
  const levelMap: Record<BoilerHealthStatus, RiskAssessment["level"]> = {
    excellent: "low",
    healthy: "low",
    attention: "medium",
    warning: "high",
    critical: "critical",
  };

  return {
    category: "efficiency",
    level: levelMap[healthStatus],
    summary: `Boiler health status ${healthStatus} — operational efficiency at risk.`,
  };
}
