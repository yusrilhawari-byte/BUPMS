import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  EnterpriseRisk,
  EnterpriseRiskCategory,
  EnterpriseTemplate,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import {
  clamp,
  fleetAverage,
  scoreToSeverity,
} from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Mitigation strategies per risk category. */
const MITIGATION: Record<EnterpriseRiskCategory, string> = {
  FUEL_SUPPLY: "Diversify fuel suppliers and optimize combustion efficiency fleet-wide.",
  UTILITY_AVAILABILITY: "Strengthen utility redundancy and backup capacity planning.",
  MAINTENANCE_CAPACITY: "Increase maintenance resources and implement predictive maintenance.",
  REGULATORY_COMPLIANCE: "Accelerate safety compliance programs and audit readiness.",
  OPERATIONAL_CONTINUITY: "Implement business continuity plans and redundancy systems.",
};

/** Generates enterprise-level risks from fleet intelligence. */
export function generateEnterpriseRisks(
  report: FleetIntelligenceReport,
  templates: EnterpriseTemplate[]
): EnterpriseRisk[] {
  const riskTemplates = templates.filter((t) => t.category === "RISK");
  const risks: EnterpriseRisk[] = [];

  const lowFuelPlants = report.plants.filter((p) => p.fuelEfficiency < 70);
  if (lowFuelPlants.length >= 1) {
    const template = riskTemplates.find((t) => t.subType === "FUEL_SUPPLY") ?? riskTemplates[0];
    const riskScore = clamp(lowFuelPlants.length * 25 + (70 - fleetAverage(report, (p) => p.fuelEfficiency)), 0, 100);
    risks.push({
      id: generateId(),
      code: template?.code ?? "ENT-RISK-001",
      category: "FUEL_SUPPLY",
      title: template?.title ?? "Fuel Supply Risk",
      description: `${lowFuelPlants.length} plant(s) below fuel efficiency threshold — enterprise fuel supply risk.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: lowFuelPlants.map((p) => p.plantCode),
      riskScore,
      mitigationStrategy: MITIGATION.FUEL_SUPPLY,
    });
  }

  const lowAvailabilityPlants = report.plants.filter((p) => p.availabilityScore < 75);
  if (lowAvailabilityPlants.length >= 1) {
    const template = riskTemplates.find((t) => t.subType === "UTILITY_AVAILABILITY") ?? riskTemplates[0];
    const riskScore = clamp(lowAvailabilityPlants.length * 22, 0, 100);
    risks.push({
      id: generateId(),
      code: template?.code ?? "ENT-RISK-002",
      category: "UTILITY_AVAILABILITY",
      title: template?.title ?? "Utility Availability Risk",
      description: `${lowAvailabilityPlants.length} plant(s) with availability below 75%.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: lowAvailabilityPlants.map((p) => p.plantCode),
      riskScore,
      mitigationStrategy: MITIGATION.UTILITY_AVAILABILITY,
    });
  }

  const criticalPlants = report.plants.filter((p) => p.criticalEquipmentCount >= 2);
  if (criticalPlants.length >= 1) {
    const template = riskTemplates.find((t) => t.subType === "MAINTENANCE_CAPACITY") ?? riskTemplates[0];
    const riskScore = clamp(criticalPlants.length * 28, 0, 100);
    risks.push({
      id: generateId(),
      code: template?.code ?? "ENT-RISK-003",
      category: "MAINTENANCE_CAPACITY",
      title: template?.title ?? "Maintenance Capacity Risk",
      description: `${criticalPlants.length} plant(s) with multiple critical equipment — maintenance capacity strain.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: criticalPlants.map((p) => p.plantCode),
      riskScore,
      mitigationStrategy: MITIGATION.MAINTENANCE_CAPACITY,
    });
  }

  const lowSafetyPlants = report.plants.filter((p) => p.safetyScore < 75);
  if (lowSafetyPlants.length >= 1) {
    const template = riskTemplates.find((t) => t.subType === "REGULATORY_COMPLIANCE") ?? riskTemplates[0];
    const riskScore = clamp(lowSafetyPlants.length * 30, 0, 100);
    risks.push({
      id: generateId(),
      code: template?.code ?? "ENT-RISK-004",
      category: "REGULATORY_COMPLIANCE",
      title: template?.title ?? "Regulatory Compliance Risk",
      description: `${lowSafetyPlants.length} plant(s) below safety threshold — compliance risk.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: lowSafetyPlants.map((p) => p.plantCode),
      riskScore,
      mitigationStrategy: MITIGATION.REGULATORY_COMPLIANCE,
    });
  }

  if (report.risks.filter((r) => r.severity === "CRITICAL" || r.severity === "HIGH").length >= 2) {
    const template = riskTemplates.find((t) => t.subType === "OPERATIONAL_CONTINUITY") ?? riskTemplates[0];
    const highRisks = report.risks.filter((r) => r.severity === "CRITICAL" || r.severity === "HIGH");
    const riskScore = clamp(highRisks.length * 25, 0, 100);
    risks.push({
      id: generateId(),
      code: template?.code ?? "ENT-RISK-005",
      category: "OPERATIONAL_CONTINUITY",
      title: template?.title ?? "Operational Continuity Risk",
      description: `${highRisks.length} high/critical fleet risks threaten operational continuity.`,
      severity: scoreToSeverity(riskScore),
      affectedPlants: [...new Set(highRisks.flatMap((r) => r.affectedPlants))],
      riskScore,
      mitigationStrategy: MITIGATION.OPERATIONAL_CONTINUITY,
    });
  }

  return risks;
}

export const enterpriseRiskEngine = {
  generate: generateEnterpriseRisks,
};
