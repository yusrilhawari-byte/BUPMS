import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import {
  ENTERPRISE_HEALTH_WEIGHTS,
  ENTERPRISE_READINESS_THRESHOLDS,
} from "@/features/enterprise-intelligence/constants/enterprise-config";
import { aggregateEnterprise } from "@/features/enterprise-intelligence/aggregation/enterprise-aggregator.engine";
import { generateExecutiveKPIs } from "@/features/enterprise-intelligence/executive-kpi/executive-kpi.engine";
import { generateStrategicInsights } from "@/features/enterprise-intelligence/strategy/strategic-insight.engine";
import { generateEnterpriseRisks } from "@/features/enterprise-intelligence/risk/enterprise-risk.engine";
import { generateEnterpriseOpportunities } from "@/features/enterprise-intelligence/opportunity/enterprise-opportunity.engine";
import { prioritizeInvestments } from "@/features/enterprise-intelligence/investment/investment-prioritization.engine";
import { generateExecutiveRecommendations } from "@/features/enterprise-intelligence/recommendation/executive-recommendation.engine";
import { estimateBusinessImpact } from "@/features/enterprise-intelligence/business-impact/business-impact.engine";
import { enterpriseRegistry } from "@/features/enterprise-intelligence/registry/enterprise-registry";
import type {
  EnterpriseIntelligenceSnapshot,
  EnterpriseTemplate,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { clamp, fleetAverage } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Calculates enterprise health score. */
function calculateEnterpriseHealth(report: FleetIntelligenceReport): number {
  return clamp(
    Math.round(
      report.fleetHealth * ENTERPRISE_HEALTH_WEIGHTS.fleetHealth +
        report.fleetOptimization * ENTERPRISE_HEALTH_WEIGHTS.fleetOptimization +
        fleetAverage(report, (p) => p.safetyScore) * ENTERPRISE_HEALTH_WEIGHTS.safety +
        fleetAverage(report, (p) => p.reliabilityScore) * ENTERPRISE_HEALTH_WEIGHTS.reliability
    ),
    0,
    100
  );
}

/** Calculates enterprise readiness score. */
function calculateEnterpriseReadiness(
  report: FleetIntelligenceReport,
  enterpriseHealth: number
): number {
  if (enterpriseHealth >= ENTERPRISE_READINESS_THRESHOLDS.ready) return 100;
  if (enterpriseHealth >= ENTERPRISE_READINESS_THRESHOLDS.partial) return 65;
  return 30;
}

/** Builds complete enterprise intelligence snapshot. */
export function buildEnterpriseSnapshot(
  report: FleetIntelligenceReport,
  templates?: EnterpriseTemplate[]
): EnterpriseIntelligenceSnapshot {
  const registry = templates ?? enterpriseRegistry.list();

  const enterprise = aggregateEnterprise(report, registry);
  const executiveKPIs = generateExecutiveKPIs(report, registry);
  const strategicInsights = generateStrategicInsights(report, registry);
  const enterpriseRisks = generateEnterpriseRisks(report, registry);
  const enterpriseOpportunities = generateEnterpriseOpportunities(report, registry);
  const investmentPriorities = prioritizeInvestments(
    report,
    enterpriseOpportunities,
    enterpriseRisks,
    registry
  );
  const executiveRecommendations = generateExecutiveRecommendations(
    report,
    enterpriseRisks,
    enterpriseOpportunities,
    investmentPriorities,
    registry
  );
  const businessImpact = estimateBusinessImpact(
    report,
    enterpriseOpportunities,
    enterpriseRisks,
    registry
  );

  const enterpriseHealth = calculateEnterpriseHealth(report);
  const enterpriseConfidence = report.fleetConfidence;
  const enterpriseReadiness = calculateEnterpriseReadiness(report, enterpriseHealth);

  return {
    enterprise: {
      ...enterprise,
      opportunityCount: enterpriseOpportunities.length,
    },
    executiveKPIs,
    strategicInsights,
    enterpriseRisks,
    enterpriseOpportunities,
    investmentPriorities,
    executiveRecommendations,
    businessImpact,
    enterpriseHealth,
    enterpriseConfidence,
    enterpriseReadiness,
  };
}

export const enterpriseBuilder = {
  build: buildEnterpriseSnapshot,
};
