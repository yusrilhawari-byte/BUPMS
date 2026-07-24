import { generateId } from "@/lib/core/utils/id";
import type {
  FleetPlantSummary,
  FleetRisk,
  FleetTemplate,
} from "@/features/fleet-intelligence/types/fleet.types";
import { RISK_SEVERITY_THRESHOLDS } from "@/features/fleet-intelligence/constants/fleet-config";
import { clamp } from "@/features/fleet-intelligence/shared/twin-extractor";

/** Maps risk score to severity level. */
function scoreToSeverity(
  score: number
): FleetRisk["severity"] {
  if (score >= RISK_SEVERITY_THRESHOLDS.critical) return "CRITICAL";
  if (score >= RISK_SEVERITY_THRESHOLDS.high) return "HIGH";
  if (score >= RISK_SEVERITY_THRESHOLDS.medium) return "MEDIUM";
  return "LOW";
}

/** Identifies fleet-wide risks from plant summaries. */
export function identifyFleetRisks(
  plants: FleetPlantSummary[],
  templates: FleetTemplate[]
): FleetRisk[] {
  const riskTemplates = templates.filter((t) => t.category === "RISK");
  const risks: FleetRisk[] = [];

  const lowHealthPlants = plants.filter((p) => p.health < 60);
  if (lowHealthPlants.length >= 2) {
    const template = riskTemplates.find((t) => t.metricType === "SYSTEMIC") ?? riskTemplates[0];
    const riskScore = clamp(lowHealthPlants.length * 25, 0, 100);
    risks.push({
      id: generateId(),
      riskType: "SYSTEMIC",
      title: template?.title ?? "Systemic Fleet Health Risk",
      description: `${lowHealthPlants.length} plants with health below 60 — systemic fleet degradation.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: lowHealthPlants.map((p) => p.plantCode),
      riskScore,
    });
  }

  const criticalPlants = plants.filter((p) => p.criticalEquipmentCount >= 2);
  if (criticalPlants.length >= 2) {
    const template = riskTemplates.find((t) => t.metricType === "COMMON_FAILURE") ?? riskTemplates[0];
    const riskScore = clamp(criticalPlants.length * 30, 0, 100);
    risks.push({
      id: generateId(),
      riskType: "COMMON_FAILURE",
      title: template?.title ?? "Common Equipment Failure Risk",
      description: `${criticalPlants.length} plants with multiple critical equipment — common failure pattern.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: criticalPlants.map((p) => p.plantCode),
      riskScore,
    });
  }

  const degradingPlants = plants.filter((p) => p.freshness < 50 || p.integrity < 60);
  if (degradingPlants.length >= 2) {
    const template = riskTemplates.find((t) => t.metricType === "DEGRADATION") ?? riskTemplates[0];
    const riskScore = clamp(degradingPlants.length * 22, 0, 100);
    risks.push({
      id: generateId(),
      riskType: "DEGRADATION",
      title: template?.title ?? "Fleet-Wide Degradation Risk",
      description: `${degradingPlants.length} plants with low freshness or integrity — fleet-wide degradation.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: degradingPlants.map((p) => p.plantCode),
      riskScore,
    });
  }

  const lowSyncPlants = plants.filter((p) => p.syncRate < 80);
  if (lowSyncPlants.length >= 2) {
    risks.push({
      id: generateId(),
      riskType: "SUPPLIER",
      title: "Data Synchronization Risk",
      description: `${lowSyncPlants.length} plants with sync rate below 80% — potential data pipeline issues.`,
      severity: scoreToSeverity(clamp(lowSyncPlants.length * 20, 0, 100)),
      affectedPlants: lowSyncPlants.map((p) => p.plantCode),
      riskScore: clamp(lowSyncPlants.length * 20, 0, 100),
    });
  }

  const lowSafetyPlants = plants.filter((p) => p.safetyScore < 70);
  if (lowSafetyPlants.length >= 2) {
    risks.push({
      id: generateId(),
      riskType: "SYSTEMIC",
      title: "Fleet Safety Compliance Risk",
      description: `${lowSafetyPlants.length} plants below safety threshold — fleet-wide safety concern.`,
      severity: "HIGH",
      affectedPlants: lowSafetyPlants.map((p) => p.plantCode),
      riskScore: clamp(lowSafetyPlants.length * 28, 0, 100),
    });
  }

  return risks;
}

export const fleetRiskEngine = {
  identify: identifyFleetRisks,
};
