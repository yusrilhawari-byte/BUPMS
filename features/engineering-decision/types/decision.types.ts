import type { Timestamp } from "@/lib/core/types/common";

/** Decision priority level. */
export type DecisionPriority = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

/** Decision urgency category. */
export type DecisionUrgency =
  | "IMMEDIATE"
  | "TODAY"
  | "THIS_WEEK"
  | "PLANNED"
  | "DEFERRED"
  | "ACCEPTED_RISK";

/** Decision strategy type. */
export type DecisionStrategy =
  | "EMERGENCY_SHUTDOWN"
  | "IMMEDIATE_SAFETY"
  | "PRODUCTION_PROTECTION"
  | "ENERGY_OPTIMIZATION"
  | "FUEL_SAVING"
  | "COST_REDUCTION"
  | "HEAT_RECOVERY"
  | "MAINTENANCE_PLANNING"
  | "PM_SCHEDULING"
  | "DEFERRED_MAINTENANCE"
  | "ENVIRONMENTAL_COMPLIANCE"
  | "RELIABILITY_IMPROVEMENT"
  | "OPERATIONAL_OPTIMIZATION"
  | "RESOURCE_OPTIMIZATION"
  | "RISK_ACCEPTANCE"
  | "COMBUSTION_OPTIMIZATION"
  | "WATER_TREATMENT"
  | "STEAM_SYSTEM"
  | "INSULATION_INVESTMENT"
  | "EQUIPMENT_UPGRADE"
  | "OUTAGE_PLANNING"
  | "SAFETY_INTERLOCK"
  | "LOAD_BALANCING"
  | "CONDENSATE_RECOVERY"
  | "BLOWDOWN_OPTIMIZATION";

/** Implementation difficulty. */
export type ImplementationDifficulty = "low" | "medium" | "high";

/** Engineering decision output. */
export type EngineeringDecision = {
  id: string;
  code: string;
  title: string;
  description: string;
  priority: DecisionPriority;
  decisionScore: number;
  confidence: number;
  urgency: DecisionUrgency;
  estimatedSaving: number;
  estimatedCost: number;
  estimatedROI: number;
  paybackPeriod: string;
  shutdownRequired: boolean;
  implementationDifficulty: ImplementationDifficulty;
  implementationWindow: string;
  expectedBenefit: string;
  riskIfDelayed: string;
  recommendationReference: string;
  actionQueuePosition: number;
  metadata?: Record<string, unknown>;
};

/** Shutdown plan item. */
export type ShutdownPlanItem = {
  equipment: string;
  window: string;
  duration: string;
  decisionCodes: string[];
};

/** Decision report output. */
export type DecisionReport = {
  decisions: EngineeringDecision[];
  criticalActions: EngineeringDecision[];
  immediateActions: EngineeringDecision[];
  plannedActions: EngineeringDecision[];
  deferredActions: EngineeringDecision[];
  acceptedRisks: EngineeringDecision[];
  shutdownPlan: ShutdownPlanItem[];
  estimatedAnnualSaving: number;
  estimatedImplementationCost: number;
  executiveSummary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Decision template in registry. */
export type DecisionTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  strategy: DecisionStrategy;
  recommendationCodes: string[];
  basePriority: DecisionPriority;
  urgencyWeight: number;
  roiWeight: number;
  shutdownPolicy: boolean;
  implementationWindow: string;
  expectedBenefit: string;
  riskIfDelayed: string;
  minConfidence: number;
  minSaving: number;
  tags: string[];
};

/** Evaluator context for a single recommendation. */
export type DecisionEvaluationContext = {
  recommendationCode: string;
  priority: DecisionPriority;
  confidence: number;
  estimatedSaving: number;
  estimatedCost: number;
  shutdownRequired: boolean;
  difficulty: ImplementationDifficulty;
  urgency: DecisionUrgency;
  riskIfIgnored: string;
};

/** Ranking input for decision scoring. */
export type DecisionRankingInput = {
  priority: DecisionPriority;
  decisionScore: number;
  confidence: number;
  estimatedROI: number;
  urgency: DecisionUrgency;
};
