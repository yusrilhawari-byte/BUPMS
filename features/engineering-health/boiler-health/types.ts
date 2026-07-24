/**
 * Boiler Health Index types.
 */

import type { BusinessImpactEstimate } from "@/shared/business/impact-types";
import type { EngineeringContext } from "@/shared/plant-model";

export type HealthGrade = "A+" | "A" | "B" | "C" | "D" | "Critical";

export type BoilerHealthStatus =
  | "excellent"
  | "healthy"
  | "attention"
  | "warning"
  | "critical";

export type ConfidenceLevel = "low" | "medium" | "high" | "very-high";

export type PriorityActionCategory =
  | "immediate"
  | "24-hours"
  | "next-shutdown"
  | "preventive"
  | "future-improvement";

export type RiskCategory =
  | "safety"
  | "reliability"
  | "efficiency"
  | "availability"
  | "maintainability";

export type DisciplineScoreEntry = {
  disciplineId: string;
  title: string;
  score: number;
  status: BoilerHealthStatus;
  weight: number;
  confidence: number;
};

export type ExecutiveSummary = {
  currentCondition: string;
  primaryDegradation: string;
  mainOperationalRisk: string;
  recommendedFocus: string;
  businessImplication: string;
  narrative: string;
};

export type PriorityAction = {
  category: PriorityActionCategory;
  action: string;
  disciplineId: string;
  rationale: string;
};

export type RiskAssessment = {
  category: RiskCategory;
  level: "low" | "medium" | "high" | "critical";
  summary: string;
};

export type HealthBadgeData = {
  grade: HealthGrade;
  status: BoilerHealthStatus;
  statusLabel: string;
  score: number;
};

export type ExecutiveEvidencePackage = {
  overview: string;
  disciplineSummary: string;
  riskSummary: string;
  businessImpact: string;
  priorityActions: string[];
  references: string[];
  confidence: number;
};

export type EvidenceLink = {
  id: string;
  title: string;
  type: "discipline" | "executive";
  disciplineId?: string;
};

export type BoilerHealthResult = {
  equipmentId: string;
  boilerName: string;
  timestamp: string;
  overallHealthScore: number;
  healthStatus: BoilerHealthStatus;
  healthGrade: HealthGrade;
  healthBadge: HealthBadgeData;
  executiveSummary: ExecutiveSummary;
  topFindings: string[];
  highestRisk: RiskAssessment;
  priorityActions: PriorityAction[];
  confidence: ConfidenceLevel;
  confidenceScore: number;
  disciplineScores: DisciplineScoreEntry[];
  businessImpactSummary: BusinessImpactEstimate;
  engineeringContext: EngineeringContext | null;
  evidencePackage: ExecutiveEvidencePackage;
  evidenceLinks: EvidenceLink[];
  signals: import("@/shared/signals").EngineeringSignal[];
};

export type BoilerHealthInput = {
  equipmentId?: string;
  boilerName?: string;
  timestamp?: string;
};
