import type {
  FindingCategory,
  FindingSeverity,
  ImpactAssessment,
  ImpactArea,
  ImpactLevel,
} from "@/features/engineering-finding/types/finding.types";
import {
  CATEGORY_IMPACT_DEFAULTS,
  SEVERITY_TO_IMPACT,
} from "@/features/engineering-finding/constants/finding-config";

/** Assesses impact across engineering areas for a finding. */
export function assessImpact(
  category: FindingCategory,
  severity: FindingSeverity,
  customAreas?: ImpactArea[]
): ImpactAssessment[] {
  const areas = customAreas ?? CATEGORY_IMPACT_DEFAULTS[category] ?? ["production"];
  const baseLevel = SEVERITY_TO_IMPACT[severity];

  return areas.map((area) => ({
    area,
    level: adjustImpactForArea(area, baseLevel, severity),
  }));
}

function adjustImpactForArea(
  area: ImpactArea,
  baseLevel: ImpactLevel,
  severity: FindingSeverity
): ImpactLevel {
  if (area === "safety" && (severity === "critical" || severity === "high")) {
    return "CRITICAL";
  }

  if (area === "environment" && severity === "critical") {
    return "HIGH";
  }

  return baseLevel;
}

/** Returns the highest impact level across assessments. */
export function highestImpactLevel(assessments: ImpactAssessment[]): ImpactLevel {
  const order: ImpactLevel[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

  for (const level of order) {
    if (assessments.some((a) => a.level === level)) return level;
  }

  return "LOW";
}

export const impactEngine = {
  name: "impact-engine",
  assess: assessImpact,
};
