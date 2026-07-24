import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type {
  DiagnosisItem,
  KpiItem,
  OpportunityItem,
} from "@/features/engineering-performance/types/performance.types";
import { FORMULA_NAMES } from "@/features/engineering-performance/constants/performance-config";
import {
  findResult,
  isDegraded,
} from "@/features/engineering-performance/shared/result-index.helper";

type OpportunityRule = {
  category: OpportunityItem["category"];
  title: string;
  description: string;
  priority: OpportunityItem["priority"];
  estimatedImpact: string;
  evaluate: (results: CalculationResult[], kpis: KpiItem[], diagnoses: DiagnosisItem[]) => boolean;
};

const OPPORTUNITY_RULES: OpportunityRule[] = [
  {
    category: "fuel-saving",
    title: "Fuel Saving",
    description: "Combustion tuning and excess air reduction can reduce fuel consumption.",
    priority: "high",
    estimatedImpact: "3–8% fuel reduction potential",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.excessAir)),
  },
  {
    category: "fuel-saving",
    title: "Fuel Saving via Efficiency Recovery",
    description: "Boiler efficiency improvement through fouling removal and tuning.",
    priority: "high",
    estimatedImpact: "2–5% efficiency gain potential",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.boilerEfficiency)),
  },
  {
    category: "steam-saving",
    title: "Steam Saving",
    description: "Optimize boiler load to reduce steam waste during low demand.",
    priority: "medium",
    estimatedImpact: "1–3% steam output reduction in waste",
    evaluate: (results) => {
      const load = findResult(results, FORMULA_NAMES.boilerLoadPercentage);
      return load !== null && load.value < 40;
    },
  },
  {
    category: "heat-recovery",
    title: "Heat Recovery",
    description: "Stack economizer or air preheater can recover waste heat.",
    priority: "high",
    estimatedImpact: "2–4% fuel energy recovery potential",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.stackLoss)),
  },
  {
    category: "water-saving",
    title: "Water Saving",
    description: "Improve cycles of concentration to reduce blowdown water loss.",
    priority: "medium",
    estimatedImpact: "10–30% blowdown reduction potential",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.blowdownPercentage)),
  },
  {
    category: "emission-reduction",
    title: "Emission Reduction",
    description: "Optimized combustion reduces CO₂ and NOx emissions per unit output.",
    priority: "medium",
    estimatedImpact: "Proportional to fuel savings achieved",
    evaluate: (results) =>
      isDegraded(findResult(results, FORMULA_NAMES.combustionEfficiency)) ||
      isDegraded(findResult(results, FORMULA_NAMES.excessAir)),
  },
  {
    category: "heat-recovery",
    title: "Blowdown Heat Recovery",
    description: "Blowdown heat recovery system can capture waste energy.",
    priority: "low",
    estimatedImpact: "0.5–1.5% fuel energy recovery",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.blowdownLoss)),
  },
];

/** Identifies improvement opportunities from performance analysis. */
export function identifyOpportunities(
  results: CalculationResult[],
  kpis: KpiItem[],
  diagnoses: DiagnosisItem[]
): OpportunityItem[] {
  const opportunities: OpportunityItem[] = [];
  const seen = new Set<string>();

  for (const rule of OPPORTUNITY_RULES) {
    if (rule.evaluate(results, kpis, diagnoses)) {
      const key = `${rule.category}:${rule.title}`;
      if (seen.has(key)) continue;
      seen.add(key);

      opportunities.push({
        title: rule.title,
        description: rule.description,
        priority: rule.priority,
        estimatedImpact: rule.estimatedImpact,
        category: rule.category,
      });
    }
  }

  return opportunities;
}

export const opportunityEngine = {
  name: "opportunity-engine",
  analyze: identifyOpportunities,
};
