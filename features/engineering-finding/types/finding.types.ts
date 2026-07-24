import type { Timestamp } from "@/lib/core/types/common";

/** Finding severity level. */
export type FindingSeverity = "low" | "medium" | "high" | "critical";

/** Finding priority level. */
export type FindingPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

/** Finding lifecycle status. */
export type FindingStatus = "open" | "acknowledged" | "resolved" | "monitoring";

/** Impact assessment area. */
export type ImpactArea =
  | "production"
  | "energy"
  | "cost"
  | "reliability"
  | "safety"
  | "environment";

/** Impact level. */
export type ImpactLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

/** Urgency category. */
export type UrgencyCategory =
  | "IMMEDIATE"
  | "TODAY"
  | "THIS_WEEK"
  | "PLANNED"
  | "MONITOR";

/** Finding category. */
export type FindingCategory =
  | "boiler"
  | "combustion"
  | "heat-transfer"
  | "water"
  | "energy"
  | "safety"
  | "steam"
  | "utilities";

/** Evidence item aggregated from triggered rules. */
export type FindingEvidence = {
  sourceRule: string;
  field: string;
  value: string;
  reason: string;
};

/** Impact assessment for a finding. */
export type ImpactAssessment = {
  area: ImpactArea;
  level: ImpactLevel;
};

/** Engineering finding output. */
export type EngineeringFinding = {
  id: string;
  code: string;
  title: string;
  category: FindingCategory;
  description: string;
  severity: FindingSeverity;
  priority: FindingPriority;
  confidence: number;
  status: FindingStatus;
  evidence: FindingEvidence[];
  affectedSystems: string[];
  impact: ImpactAssessment[];
  urgency: UrgencyCategory;
  recommendationReference: string;
  knowledgeReference: string;
  metadata?: Record<string, unknown>;
};

/** Finding report output. */
export type FindingReport = {
  totalFindings: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  summary: string[];
  findings: EngineeringFinding[];
  generatedAt: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Finding template in registry — maps rule codes to a finding. */
export type FindingTemplate = {
  id: string;
  code: string;
  title: string;
  category: FindingCategory;
  description: string;
  ruleCodes: string[];
  minRulesToTrigger: number;
  affectedSystems: string[];
  impactAreas: ImpactArea[];
  recommendationReference: string;
  knowledgeReference: string;
  defaultSeverity: FindingSeverity;
};
