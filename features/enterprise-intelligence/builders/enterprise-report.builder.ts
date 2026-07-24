import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import { MAX_ENTERPRISE_SUMMARY_LINES } from "@/features/enterprise-intelligence/constants/enterprise-config";
import { buildEnterpriseSnapshot } from "@/features/enterprise-intelligence/builders/enterprise.builder";
import type {
  EnterpriseIntelligenceReport,
  EnterpriseIntelligenceSnapshot,
} from "@/features/enterprise-intelligence/types/enterprise.types";

function buildSummary(snapshot: EnterpriseIntelligenceSnapshot): string[] {
  const summary: string[] = [];

  summary.push(
    `Enterprise intelligence orchestrated — ${snapshot.enterprise.plantCount} plant(s), enterprise health: ${snapshot.enterpriseHealth}%, readiness: ${snapshot.enterpriseReadiness}%.`
  );

  const belowTargetKPIs = snapshot.executiveKPIs.filter((k) => k.status === "BELOW_TARGET");
  if (belowTargetKPIs.length > 0) {
    summary.push(
      `${belowTargetKPIs.length} executive KPI(s) below target: ${belowTargetKPIs.map((k) => k.name).join(", ")}.`
    );
  }

  if (snapshot.strategicInsights.length > 0) {
    const critical = snapshot.strategicInsights.filter((i) => i.priority === "CRITICAL");
    summary.push(
      `${snapshot.strategicInsights.length} strategic insight(s)${critical.length > 0 ? ` (${critical.length} critical)` : ""}.`
    );
  }

  if (snapshot.enterpriseRisks.length > 0) {
    const highRisks = snapshot.enterpriseRisks.filter(
      (r) => r.severity === "CRITICAL" || r.severity === "HIGH"
    );
    summary.push(
      `${snapshot.enterpriseRisks.length} enterprise risk(s)${highRisks.length > 0 ? ` (${highRisks.length} high/critical)` : ""}.`
    );
  }

  if (snapshot.enterpriseOpportunities.length > 0) {
    summary.push(
      `${snapshot.enterpriseOpportunities.length} enterprise opportunit(ies) — estimated value $${snapshot.enterpriseOpportunities.reduce((s, o) => s + o.estimatedValue, 0).toLocaleString()}.`
    );
  }

  if (snapshot.investmentPriorities.length > 0) {
    const top = snapshot.investmentPriorities[0];
    summary.push(
      `Top investment priority: ${top.title} (score ${top.priorityScore}, ROI ${top.roi}%).`
    );
  }

  if (snapshot.executiveRecommendations.length > 0) {
    const immediate = snapshot.executiveRecommendations.filter((r) => r.horizon === "IMMEDIATE");
    summary.push(
      `${snapshot.executiveRecommendations.length} executive recommendation(s)${immediate.length > 0 ? ` (${immediate.length} immediate)` : ""}.`
    );
  }

  summary.push(
    `Business impact: $${snapshot.businessImpact.annualCostSaving.toLocaleString()} annual saving, ${snapshot.businessImpact.co2ReductionTons}t CO₂ reduction potential.`
  );

  return summary.slice(0, MAX_ENTERPRISE_SUMMARY_LINES);
}

/** Builds full EnterpriseIntelligenceReport from fleet intelligence report. */
export function buildEnterpriseReport(
  report: FleetIntelligenceReport
): EnterpriseIntelligenceReport {
  const snapshot = buildEnterpriseSnapshot(report);

  return {
    enterprise: snapshot.enterprise,
    executiveKPIs: snapshot.executiveKPIs,
    strategicInsights: snapshot.strategicInsights,
    enterpriseRisks: snapshot.enterpriseRisks,
    enterpriseOpportunities: snapshot.enterpriseOpportunities,
    investmentPriorities: snapshot.investmentPriorities,
    executiveRecommendations: snapshot.executiveRecommendations,
    businessImpact: snapshot.businessImpact,
    enterpriseHealth: snapshot.enterpriseHealth,
    enterpriseConfidence: snapshot.enterpriseConfidence,
    enterpriseReadiness: snapshot.enterpriseReadiness,
    summary: buildSummary(snapshot),
    timestamp: new Date().toISOString(),
    metadata: {
      plantCount: snapshot.enterprise.plantCount,
      executiveKpiCount: snapshot.executiveKPIs.length,
      strategicInsightCount: snapshot.strategicInsights.length,
      enterpriseRiskCount: snapshot.enterpriseRisks.length,
      opportunityCount: snapshot.enterpriseOpportunities.length,
      investmentPriorityCount: snapshot.investmentPriorities.length,
      executiveRecommendationCount: snapshot.executiveRecommendations.length,
      enterpriseHealth: snapshot.enterpriseHealth,
      enterpriseConfidence: snapshot.enterpriseConfidence,
      enterpriseReadiness: snapshot.enterpriseReadiness,
      annualCostSaving: snapshot.businessImpact.annualCostSaving,
      co2ReductionTons: snapshot.businessImpact.co2ReductionTons,
      sourceReportTimestamp: report.timestamp,
      fleetHealth: report.fleetHealth,
      fleetOptimization: report.fleetOptimization,
    },
  };
}

export const enterpriseReportBuilder = {
  build: buildEnterpriseReport,
};
