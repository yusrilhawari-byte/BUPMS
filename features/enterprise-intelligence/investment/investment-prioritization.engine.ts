import { generateId } from "@/lib/core/utils/id";
import type { FleetIntelligenceReport } from "@/features/fleet-intelligence/types/fleet.types";
import {
  INVESTMENT_PRIORITY_WEIGHTS,
} from "@/features/enterprise-intelligence/constants/enterprise-config";
import type {
  EnterpriseOpportunity,
  EnterpriseRisk,
  EnterpriseTemplate,
  InvestmentPriority,
} from "@/features/enterprise-intelligence/types/enterprise.types";
import { clamp, roundTo } from "@/features/enterprise-intelligence/shared/fleet-extractor";

/** Calculates investment priority score. */
function calculatePriorityScore(
  roi: number,
  paybackMonths: number,
  riskReduction: number,
  businessValue: number,
  engineeringValue: number
): number {
  const paybackScore = clamp(100 - paybackMonths * 2, 0, 100);
  return clamp(
    Math.round(
      roi * INVESTMENT_PRIORITY_WEIGHTS.roi +
        paybackScore * INVESTMENT_PRIORITY_WEIGHTS.payback +
        riskReduction * INVESTMENT_PRIORITY_WEIGHTS.riskReduction +
        businessValue * INVESTMENT_PRIORITY_WEIGHTS.businessValue +
        engineeringValue * INVESTMENT_PRIORITY_WEIGHTS.engineeringValue
    ),
    0,
    100
  );
}

/** Generates investment priorities from opportunities and risks. */
export function prioritizeInvestments(
  report: FleetIntelligenceReport,
  opportunities: EnterpriseOpportunity[],
  risks: EnterpriseRisk[],
  templates: EnterpriseTemplate[]
): InvestmentPriority[] {
  const investTemplates = templates.filter((t) => t.category === "INVESTMENT");
  const priorities: InvestmentPriority[] = [];

  for (const opp of opportunities) {
    const isCapex = opp.estimatedValue >= 50000;
    const template = investTemplates.find(
      (t) => t.subType === (isCapex ? "CAPEX" : "OPEX")
    ) ?? investTemplates[0];

    const roi = clamp(Math.round(opp.estimatedValue / 100000 * 20), 5, 40);
    const paybackMonths = clamp(Math.round(120 - roi * 2), 12, 60);
    const riskReduction = risks.length > 0 ? clamp(risks.length * 15, 0, 100) : 20;
    const businessValue = clamp(Math.round(opp.estimatedValue / 10000), 10, 100);
    const engineeringValue = opp.confidence;

    priorities.push({
      id: generateId(),
      code: template?.code ?? "ENT-INVEST-001",
      title: `${opp.title} — Investment`,
      investmentType: isCapex ? "CAPEX" : "OPEX",
      roi,
      paybackMonths,
      riskReduction,
      businessValue,
      engineeringValue,
      priorityScore: calculatePriorityScore(roi, paybackMonths, riskReduction, businessValue, engineeringValue),
      rationale: opp.description,
    });
  }

  const criticalRisks = risks.filter((r) => r.severity === "CRITICAL" || r.severity === "HIGH");
  for (const risk of criticalRisks) {
    const template = investTemplates.find((t) => t.subType === "CAPEX") ?? investTemplates[0];
    priorities.push({
      id: generateId(),
      code: template?.code ?? "ENT-INVEST-003",
      title: `Risk Mitigation — ${risk.title}`,
      investmentType: "CAPEX",
      roi: 15,
      paybackMonths: 36,
      riskReduction: risk.riskScore,
      businessValue: clamp(risk.riskScore, 20, 100),
      engineeringValue: 80,
      priorityScore: calculatePriorityScore(15, 36, risk.riskScore, risk.riskScore, 80),
      rationale: risk.mitigationStrategy,
    });
  }

  return priorities.sort((a, b) => b.priorityScore - a.priorityScore);
}

export const investmentPrioritizationEngine = {
  prioritize: prioritizeInvestments,
};
