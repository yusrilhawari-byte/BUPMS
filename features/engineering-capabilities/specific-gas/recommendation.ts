/**
 * Recommendation builder for Specific Gas Consumption capability.
 */

import type { SpecificGasCalculationResult } from "./formula";
import type { SpecificGasEvidence } from "./evidence";
import { SPECIFIC_GAS_THRESHOLDS, type SpecificGasStatus } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";

export type SpecificGasRecommendation = {
  severity: RecommendationSeverity;
  possibleRootCauses: string[];
  recommendedInspection: string[];
  recommendedAction: string;
  estimatedGasSavingPlaceholder: string;
  estimatedCostSavingPlaceholder: string;
  inspectionPriority: string;
  estimatedTime: string;
};

function mapSeverity(status: SpecificGasStatus): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function buildSpecificGasRecommendation(
  calculation: SpecificGasCalculationResult,
  _evidence: SpecificGasEvidence,
  variables: { steamProduction: { value: number }; operatingHours: { value: number } }
): SpecificGasRecommendation {
  const severity = mapSeverity(calculation.status);

  const possibleRootCauses = [
    "Excess combustion air increasing flue gas mass flow",
    "Elevated stack temperature indicating heat loss to atmosphere",
    "Incomplete economizer heat recovery at current load",
    "Burner turndown inefficiency at high boiler load",
    "Fuel flow meter drift causing over-firing",
  ];

  const recommendedInspection = [
    "Verify excess O₂ against burner control setpoint (current vs target 3.5%)",
    "Inspect air damper position and actuator response time",
    "Check stack temperature trend over last 4 hours",
    "Confirm gas flow meter calibration and compensation",
    "Review feedwater temperature contribution to heat balance",
  ];

  const recommendedAction = [
    `Reduce excess air to lower specific gas from ${calculation.specificGasNm3PerTon} Nm³/ton toward the ${SPECIFIC_GAS_THRESHOLDS.normal} Nm³/ton benchmark.`,
    "Verify air damper response over 30-minute observation window.",
    "Monitor gas consumption per ton and stack temperature for confirmation.",
    "Escalate to combustion specialist if SGC remains above warning band after adjustment.",
  ].join(" ");

  const gasSavingNm3PerH = Math.round(
    calculation.deviationFromTarget * variables.steamProduction.value * 0.7
  );
  const costSavingPerHour = Math.round(gasSavingNm3PerH * 0.42);

  return {
    severity,
    possibleRootCauses,
    recommendedInspection,
    recommendedAction,
    estimatedGasSavingPlaceholder: `Estimated gas saving: ~${gasSavingNm3PerH} Nm³/h (~70% of current deviation recoverable) — placeholder.`,
    estimatedCostSavingPlaceholder: `Estimated cost saving: ~${costSavingPerHour} USD/h · ~${Math.round(costSavingPerHour * variables.operatingHours.value)} USD/shift — placeholder for cost model integration.`,
    inspectionPriority:
      severity === "high"
        ? "Immediate — within current shift"
        : severity === "medium"
          ? "High — within 4 hours"
          : "Routine — next scheduled inspection",
    estimatedTime: "30–45 minutes (inspection + combustion adjustment)",
  };
}
