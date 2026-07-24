import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import type {
  EnterpriseOpportunity,
  EnterpriseRisk,
  EnterpriseTemplate,
  ExecutiveRecommendation,
  InvestmentPriority,
  RecommendationHorizon,
} from "@/features/enterprise-intelligence/types/enterprise.types";

/** Generates executive recommendations from fleet intelligence analysis. */
export function generateExecutiveRecommendations(
  report: FleetIntelligenceReport,
  risks: EnterpriseRisk[],
  opportunities: EnterpriseOpportunity[],
  investments: InvestmentPriority[],
  templates: EnterpriseTemplate[]
): ExecutiveRecommendation[] {
  const execTemplates = templates.filter((t) => t.category === "EXECUTIVE");
  const recommendations: ExecutiveRecommendation[] = [];

  const criticalRisks = risks.filter((r) => r.severity === "CRITICAL");
  if (criticalRisks.length > 0) {
    const template = execTemplates.find((t) => t.subType === "IMMEDIATE") ?? execTemplates[0];
    recommendations.push({
      id: generateId(),
      code: template?.code ?? "ENT-EXEC-001",
      title: template?.title ?? "Immediate Action Required",
      description: `${criticalRisks.length} critical enterprise risk(s) require immediate executive attention.`,
      horizon: "IMMEDIATE",
      priority: "CRITICAL",
      affectedAreas: criticalRisks.map((r) => r.category),
      expectedOutcome: "Risk mitigation and operational continuity restored.",
    });
  }

  const topInvestment = investments[0];
  if (topInvestment) {
    const template = execTemplates.find((t) => t.subType === "QUARTERLY") ?? execTemplates[0];
    recommendations.push({
      id: generateId(),
      code: template?.code ?? "ENT-EXEC-002",
      title: "Quarterly Investment Approval",
      description: `Approve ${topInvestment.investmentType} investment: ${topInvestment.title} — ROI ${topInvestment.roi}%, payback ${topInvestment.paybackMonths} months.`,
      horizon: "QUARTERLY",
      priority: topInvestment.priorityScore >= 70 ? "HIGH" : "MEDIUM",
      affectedAreas: ["INVESTMENT", topInvestment.investmentType],
      expectedOutcome: `Priority score ${topInvestment.priorityScore} — ${topInvestment.rationale}`,
    });
  }

  if (report.fleetOptimization < 75) {
    const template = execTemplates.find((t) => t.subType === "ANNUAL") ?? execTemplates[0];
    recommendations.push({
      id: generateId(),
      code: template?.code ?? "ENT-EXEC-003",
      title: "Annual Fleet Optimization Program",
      description: `Fleet optimization at ${report.fleetOptimization}% — launch annual optimization program.`,
      horizon: "ANNUAL",
      priority: "HIGH",
      affectedAreas: ["OPTIMIZATION", "FLEET"],
      expectedOutcome: "Fleet optimization index target 80%+ within 12 months.",
    });
  }

  if (opportunities.length >= 3) {
    const template = execTemplates.find((t) => t.subType === "STRATEGIC") ?? execTemplates[0];
    recommendations.push({
      id: generateId(),
      code: template?.code ?? "ENT-EXEC-004",
      title: "Strategic Enterprise Transformation",
      description: `${opportunities.length} enterprise opportunities identified — strategic transformation initiative recommended.`,
      horizon: "STRATEGIC",
      priority: "HIGH",
      affectedAreas: opportunities.map((o) => o.opportunityType),
      expectedOutcome: "Enterprise-wide engineering excellence and cost reduction.",
    });
  }

  const lowSafety = report.plants.filter((p) => p.safetyScore < 75);
  if (lowSafety.length > 0) {
    const template = execTemplates.find((t) => t.subType === "IMMEDIATE") ?? execTemplates[0];
    recommendations.push({
      id: generateId(),
      code: template?.code ?? "ENT-EXEC-005",
      title: "Safety Executive Action",
      description: `${lowSafety.length} plant(s) below safety threshold — executive safety review required.`,
      horizon: "IMMEDIATE",
      priority: "CRITICAL",
      affectedAreas: ["SAFETY", "COMPLIANCE"],
      expectedOutcome: "Safety scores restored above 75% across affected plants.",
    });
  }

  if (report.bestPractices.length >= 2) {
    recommendations.push({
      id: generateId(),
      code: "ENT-EXEC-007",
      title: "Fleet Best Practice Rollout",
      description: `Deploy ${report.bestPractices.length} best practices across fleet.`,
      horizon: "QUARTERLY",
      priority: "MEDIUM",
      affectedAreas: ["BEST_PRACTICE", "FLEET"],
      expectedOutcome: "Cross-plant performance improvement from proven strategies.",
    });
  }

  return recommendations;
}

export const executiveRecommendationEngine = {
  generate: generateExecutiveRecommendations,
};
