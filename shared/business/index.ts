/**
 * Shared business foundation contracts.
 * Architecture only — no calculations.
 */

export type {
  ImpactSeverityLabel,
  ImpactResourceType,
  ResourceImpactEstimate,
  BusinessImpactEstimate,
  ImpactComparison,
} from "./impact-types";

export type {
  SavingCategory,
  SavingPeriod,
  SavingEstimate,
  SavingProjection,
  SavingScenario,
} from "./saving-types";

export type {
  CostCategory,
  CostPeriod,
  CostEstimate,
  CostProjection,
  CostScenarioComparison,
} from "./cost-types";
