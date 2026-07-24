import type { MonitoringReport } from "@/features/engineering-monitoring/types/monitoring.types";
import { EFFECTIVENESS_WEIGHTS } from "@/features/engineering-verification/constants/verification-config";
import type {
  EffectivenessMetrics,
  EngineeringVerification,
} from "@/features/engineering-verification/types/verification.types";
import { normalizeScore, roundTo } from "@/features/engineering-verification/shared/validation.helper";

/** Computes effectiveness metrics from monitoring report and verifications. */
export function analyzeEffectiveness(
  report: MonitoringReport,
  verifications: EngineeringVerification[]
): EffectivenessMetrics {
  const exec = report.executionMetrics;
  const sla = report.slaMetrics;

  const completionEffectiveness = normalizeScore(exec.completionRate);
  const slaEffectiveness = normalizeScore(sla.overallCompliance);

  const criticalAlerts = report.alerts.filter((a) => a.severity === "CRITICAL").length;
  const totalAlerts = report.alerts.length;
  const alertResolutionRate =
    totalAlerts > 0
      ? normalizeScore(1 - criticalAlerts / totalAlerts)
      : 100;

  const verifiedCount = verifications.filter((v) => v.status === "VERIFIED").length;
  const failedCount = verifications.filter(
    (v) => v.status === "FAILED" || v.status === "REOPENED"
  ).length;

  const improvementPotential = roundTo(
    verifications.reduce((sum, v) => sum + (100 - v.score), 0) /
      Math.max(verifications.length, 1)
  );

  const overallEffectiveness = roundTo(
    completionEffectiveness * EFFECTIVENESS_WEIGHTS.completion +
      slaEffectiveness * EFFECTIVENESS_WEIGHTS.sla +
      alertResolutionRate * EFFECTIVENESS_WEIGHTS.alertResolution +
      (verifiedCount / Math.max(verifications.length, 1)) *
        100 *
        EFFECTIVENESS_WEIGHTS.compliance
  );

  return {
    overallEffectiveness,
    completionEffectiveness,
    slaEffectiveness,
    alertResolutionRate,
    improvementPotential,
    verifiedCount,
    failedCount,
  };
}

export const effectivenessEngine = {
  analyze: analyzeEffectiveness,
};
