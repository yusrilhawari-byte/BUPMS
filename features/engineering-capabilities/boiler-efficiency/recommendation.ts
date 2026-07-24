/**
 * Recommendation builder for Boiler Efficiency capability.
 * Generates structured engineering recommendations from evidence.
 */

import type { BoilerEfficiencyCalculationResult } from "./formula";
import type { BoilerEfficiencyEvidence } from "./evidence";
import type { EfficiencyStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";

export type BoilerEfficiencyRecommendation = {
  severity: RecommendationSeverity;
  possibleCauses: string[];
  recommendedInspection: string[];
  recommendedAction: string;
  expectedImprovement: string;
  estimatedSavingPlaceholder: string;
  requiredSkill: string;
  estimatedTime: string;
};

function mapSeverity(status: EfficiencyStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildBoilerEfficiencyRecommendation(
  calculation: BoilerEfficiencyCalculationResult,
  _evidence: BoilerEfficiencyEvidence
): BoilerEfficiencyRecommendation {
  const severity = mapSeverity(calculation.status);

  const possibleCauses = [
    "Excess combustion air above optimal O₂ setpoint",
    "Elevated stack temperature indicating heat loss",
    "Incomplete economizer heat recovery",
    "Burner turndown mismatch at current load",
    "Radiation losses from degraded insulation",
  ];

  const recommendedInspection = [
    "Verify excess O₂ reading against burner control setpoint",
    "Inspect air damper response and actuator stroke",
    "Check stack temperature trend over last 4 hours",
    "Confirm feedwater temperature at economizer outlet",
    "Review fuel flow meter calibration status",
  ];

  const recommendedAction = [
    "Reduce excess O₂ setpoint toward 3.5% on operating burner.",
    "Verify air damper response over 30-minute observation window.",
    "Monitor stack temperature and efficiency for confirmation of improvement.",
    "Escalate to combustion specialist if efficiency remains below warning threshold after adjustment.",
  ].join(" ");

  const expectedImprovement = [
    `Restoring efficiency from ${calculation.efficiency}% toward the 88% target`,
    `is expected to recover approximately 0.8–1.2% fuel savings`,
    `at current steam load.`,
  ].join(" ");

  return {
    severity,
    possibleCauses,
    recommendedInspection,
    recommendedAction,
    expectedImprovement,
    estimatedSavingPlaceholder:
      "Estimated saving: ~32 kg/h natural gas (~1.2% fuel reduction) — placeholder for cost model integration.",
    requiredSkill: "Utility Supervisor / Combustion Technician",
    estimatedTime: "30–45 minutes (adjustment + verification)",
  };
}
