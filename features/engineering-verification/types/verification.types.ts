import type { Timestamp } from "@/lib/core/types/common";
import type { AlertCategory, AlertSeverity } from "@/features/engineering-monitoring/types/monitoring.types";

/** Verification lifecycle status. */
export type VerificationStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "VERIFIED"
  | "FAILED"
  | "REOPENED"
  | "CLOSED";

/** Verification category. */
export type VerificationCategory =
  | "execution"
  | "compliance"
  | "effectiveness"
  | "safety"
  | "sla"
  | "quality"
  | "root-cause"
  | "improvement";

/** Compliance assessment status. */
export type ComplianceStatus = "COMPLIANT" | "PARTIAL" | "NON_COMPLIANT" | "NOT_APPLICABLE";

/** Root cause validation outcome. */
export type RootCauseValidationStatus = "VALIDATED" | "INCONCLUSIVE" | "REJECTED" | "PENDING";

/** Evidence type. */
export type EvidenceType = "METRIC" | "ALERT" | "BOTTLENECK" | "DELAY" | "HEALTH" | "SLA";

/** Engineering verification output. */
export type EngineeringVerification = {
  id: string;
  code: string;
  title: string;
  category: VerificationCategory;
  status: VerificationStatus;
  score: number;
  evidenceIds: string[];
  improvementIds: string[];
  complianceStatus: ComplianceStatus;
  rootCauseId?: string;
  reopenRequired: boolean;
  rankScore?: number;
  metadata?: Record<string, unknown>;
};

/** Verification evidence record. */
export type VerificationEvidence = {
  id: string;
  verificationId: string;
  verificationCode: string;
  type: EvidenceType;
  source: string;
  description: string;
  value: string;
  severity?: AlertSeverity;
  timestamp: string;
};

/** Verification improvement recommendation. */
export type VerificationImprovement = {
  id: string;
  verificationId: string;
  verificationCode: string;
  title: string;
  description: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  estimatedImpact: string;
  category: AlertCategory | "GENERAL";
};

/** Effectiveness metrics. */
export type EffectivenessMetrics = {
  overallEffectiveness: number;
  completionEffectiveness: number;
  slaEffectiveness: number;
  alertResolutionRate: number;
  improvementPotential: number;
  verifiedCount: number;
  failedCount: number;
};

/** Compliance assessment. */
export type ComplianceAssessment = {
  overallStatus: ComplianceStatus;
  compliantCount: number;
  partialCount: number;
  nonCompliantCount: number;
  complianceRate: number;
  findings: ComplianceFinding[];
};

/** Compliance finding. */
export type ComplianceFinding = {
  verificationCode: string;
  status: ComplianceStatus;
  criterion: string;
  finding: string;
};

/** Root cause validation record. */
export type RootCauseValidation = {
  id: string;
  verificationId: string;
  verificationCode: string;
  rootCause: string;
  status: RootCauseValidationStatus;
  evidence: string[];
  validatedAt?: string;
  rejectionReason?: string;
};

/** Reopen plan for failed verification. */
export type ReopenPlan = {
  id: string;
  verificationId: string;
  verificationCode: string;
  reason: string;
  requiredActions: string[];
  maxReopenAttempts: number;
  currentAttempt: number;
  canReopen: boolean;
  scheduledAt: string;
};

/** Verification report output. */
export type VerificationReport = {
  verifications: EngineeringVerification[];
  evidence: VerificationEvidence[];
  improvements: VerificationImprovement[];
  effectiveness: EffectivenessMetrics;
  compliance: ComplianceAssessment;
  rootCauses: RootCauseValidation[];
  reopenPlans: ReopenPlan[];
  overallScore: number;
  overallStatus: VerificationStatus;
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Evidence criterion in template. */
export type EvidenceCriterion = {
  type: EvidenceType;
  source: string;
  description: string;
};

/** Compliance criterion in template. */
export type ComplianceCriterion = {
  criterion: string;
  threshold: number;
  metric: string;
};

/** Verification template in registry. */
export type VerificationTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: VerificationCategory;
  alertCategories: AlertCategory[];
  evidenceCriteria: EvidenceCriterion[];
  complianceCriteria: ComplianceCriterion[];
  baseScore: number;
  reopenOnFailure: boolean;
  maxReopenAttempts: number;
  tags: string[];
};

/** Verification snapshot for builder. */
export type VerificationSnapshot = {
  verifications: EngineeringVerification[];
  evidence: VerificationEvidence[];
  improvements: VerificationImprovement[];
  effectiveness: EffectivenessMetrics;
  compliance: ComplianceAssessment;
  rootCauses: RootCauseValidation[];
  reopenPlans: ReopenPlan[];
};
