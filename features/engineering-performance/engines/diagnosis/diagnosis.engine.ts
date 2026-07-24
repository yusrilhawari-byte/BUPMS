import { generateId } from "@/lib/core/utils/id";
import type { CalculationResult } from "@/features/engineering-calculation/types/calculation.types";
import type { DiagnosisItem } from "@/features/engineering-performance/types/performance.types";
import { FORMULA_NAMES } from "@/features/engineering-performance/constants/performance-config";
import {
  findResult,
  isCritical,
  isDegraded,
} from "@/features/engineering-performance/shared/result-index.helper";

type DiagnosisRule = {
  code: string;
  title: string;
  description: string;
  severity: DiagnosisItem["severity"];
  relatedFormulas: string[];
  possibleCause: string;
  recommendedAction: string;
  evaluate: (results: CalculationResult[]) => boolean;
};

const DIAGNOSIS_RULES: DiagnosisRule[] = [
  {
    code: "DX-001",
    title: "Possible Fouling",
    description: "Boiler efficiency degraded while stack loss is elevated.",
    severity: "high",
    relatedFormulas: [FORMULA_NAMES.boilerEfficiency, FORMULA_NAMES.stackLoss],
    possibleCause: "Heat transfer surfaces may be fouled, reducing efficiency and increasing flue gas losses.",
    recommendedAction: "Schedule boiler tube inspection and cleaning. Review sootblower operation.",
    evaluate: (results) => {
      const efficiency = findResult(results, FORMULA_NAMES.boilerEfficiency);
      const stackLoss = findResult(results, FORMULA_NAMES.stackLoss);
      return isDegraded(efficiency) && isDegraded(stackLoss);
    },
  },
  {
    code: "DX-002",
    title: "Possible Burner Tuning Required",
    description: "Excess air is above acceptable operating range.",
    severity: "medium",
    relatedFormulas: [FORMULA_NAMES.excessAir],
    possibleCause: "Burner air registers may be over-open, causing excess air and heat loss.",
    recommendedAction: "Perform combustion tuning and optimize air-to-fuel ratio.",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.excessAir)),
  },
  {
    code: "DX-003",
    title: "Air/Fuel Imbalance",
    description: "Combustion efficiency low with elevated excess air.",
    severity: "high",
    relatedFormulas: [FORMULA_NAMES.combustionEfficiency, FORMULA_NAMES.excessAir],
    possibleCause: "Incomplete combustion due to improper air-fuel mixing.",
    recommendedAction: "Review burner settings, fuel pressure, and O₂ trim controller.",
    evaluate: (results) => {
      const combustion = findResult(results, FORMULA_NAMES.combustionEfficiency);
      const excessAir = findResult(results, FORMULA_NAMES.excessAir);
      return isDegraded(combustion) && isDegraded(excessAir);
    },
  },
  {
    code: "DX-004",
    title: "Water Treatment Review Required",
    description: "High blowdown rate with low cycles of concentration.",
    severity: "medium",
    relatedFormulas: [FORMULA_NAMES.blowdownPercentage, FORMULA_NAMES.cyclesOfConcentration],
    possibleCause: "Poor water chemistry control leading to excessive blowdown.",
    recommendedAction: "Review water treatment program and increase cycles of concentration.",
    evaluate: (results) => {
      const blowdown = findResult(results, FORMULA_NAMES.blowdownPercentage);
      const coc = findResult(results, FORMULA_NAMES.cyclesOfConcentration);
      return isDegraded(blowdown) && isDegraded(coc);
    },
  },
  {
    code: "DX-005",
    title: "Excessive Heat Loss",
    description: "Total heat losses exceed acceptable threshold.",
    severity: "high",
    relatedFormulas: [FORMULA_NAMES.totalHeatLoss],
    possibleCause: "Combined stack, blowdown, and radiation losses are elevated.",
    recommendedAction: "Investigate each loss component and prioritize heat recovery measures.",
    evaluate: (results) => isCritical(findResult(results, FORMULA_NAMES.totalHeatLoss)),
  },
  {
    code: "DX-006",
    title: "Energy Performance Degradation",
    description: "EnPI indicates energy consumption above baseline.",
    severity: "medium",
    relatedFormulas: [FORMULA_NAMES.enpi],
    possibleCause: "Energy consumption has increased relative to baseline period.",
    recommendedAction: "Review operational changes and implement energy conservation measures.",
    evaluate: (results) => isDegraded(findResult(results, FORMULA_NAMES.enpi)),
  },
  {
    code: "DX-007",
    title: "Boiler Overload Risk",
    description: "Boiler load exceeds rated capacity.",
    severity: "critical",
    relatedFormulas: [FORMULA_NAMES.boilerLoadPercentage],
    possibleCause: "Boiler operating above design capacity.",
    recommendedAction: "Reduce load or bring additional boiler capacity online.",
    evaluate: (results) => isCritical(findResult(results, FORMULA_NAMES.boilerLoadPercentage)),
  },
];

/** Runs diagnosis rules against CalculationResult combinations. */
export function runDiagnosis(results: CalculationResult[]): DiagnosisItem[] {
  const diagnoses: DiagnosisItem[] = [];

  for (const rule of DIAGNOSIS_RULES) {
    if (rule.evaluate(results)) {
      diagnoses.push({
        id: generateId("diagnosis"),
        code: rule.code,
        title: rule.title,
        description: rule.description,
        severity: rule.severity,
        relatedFormulas: rule.relatedFormulas,
        possibleCause: rule.possibleCause,
        recommendedAction: rule.recommendedAction,
      });
    }
  }

  return diagnoses;
}

export const diagnosisEngine = {
  name: "diagnosis-engine",
  analyze: runDiagnosis,
};
