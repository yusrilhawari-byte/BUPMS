/**
 * Risk level interpretation — consumes existing outputs only.
 */

import {
  escalateRiskLevel,
  HEALTH_STATUS_RISK,
  RISK_LEVEL_MAP,
} from "./registry";
import type { BoilerHealthResult } from "@/features/engineering-health/boiler-health/types";
import type { ExecutiveDecisionCard } from "../executive-decision-card";
import type { OperationalPriorityResult } from "../operational-priority";
import type { NormalizedSituationContext, SituationRiskLevel } from "./types";

export function determineRiskLevel(
  context: NormalizedSituationContext,
  executiveCard: ExecutiveDecisionCard,
  operationalPriority: OperationalPriorityResult,
  boilerHealth: BoilerHealthResult
): SituationRiskLevel {
  let risk: SituationRiskLevel = "low";

  const execRisk = RISK_LEVEL_MAP[executiveCard.overallStatus];
  if (execRisk) risk = escalateRiskLevel(risk, execRisk);

  const opsRisk = RISK_LEVEL_MAP[operationalPriority.overallOperationalStatus];
  if (opsRisk) risk = escalateRiskLevel(risk, opsRisk);

  const healthRisk = HEALTH_STATUS_RISK[boilerHealth.healthStatus];
  if (healthRisk) risk = escalateRiskLevel(risk, healthRisk);

  const topItemRisk = operationalPriority.topPriority?.riskLevel;
  if (topItemRisk === "critical") risk = "critical";
  else if (topItemRisk === "high") risk = escalateRiskLevel(risk, "high");
  else if (topItemRisk === "medium") risk = escalateRiskLevel(risk, "medium");

  if (context.criticalSignalCount > 0) {
    risk = escalateRiskLevel(risk, "critical");
  } else if (context.highSignalCount > 2) {
    risk = escalateRiskLevel(risk, "high");
  }

  if (
    boilerHealth.highestRisk.level === "critical" ||
    boilerHealth.highestRisk.level === "high"
  ) {
    risk = escalateRiskLevel(
      risk,
      boilerHealth.highestRisk.level === "critical" ? "critical" : "high"
    );
  }

  return risk;
}
