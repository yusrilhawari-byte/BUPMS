// Types
export type {
  VerificationStatus,
  VerificationCategory,
  ComplianceStatus,
  RootCauseValidationStatus,
  EvidenceType,
  EngineeringVerification,
  VerificationEvidence,
  VerificationImprovement,
  EffectivenessMetrics,
  ComplianceAssessment,
  ComplianceFinding,
  RootCauseValidation,
  ReopenPlan,
  VerificationReport,
  EvidenceCriterion,
  ComplianceCriterion,
  VerificationTemplate,
  VerificationSnapshot,
} from "@/features/engineering-verification/types";

// Constants
export {
  VERIFICATION_SCORE_THRESHOLDS,
  SCORE_TO_STATUS,
  EFFECTIVENESS_WEIGHTS,
  RANKING_WEIGHTS,
  DEFAULT_MAX_REOPEN_ATTEMPTS,
  MAX_VERIFICATION_SUMMARY_LINES,
  ROOT_CAUSE_CONFIDENCE_THRESHOLD,
  COMPLIANCE_THRESHOLDS,
  SEVERITY_SCORE,
} from "@/features/engineering-verification/constants";

// Shared
export {
  validateMonitoringReportInput,
  clamp,
  roundTo,
  normalizeScore,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-verification/shared";

// Evidence
export {
  buildEvidence,
  buildAllEvidence,
  evidenceEngine,
} from "@/features/engineering-verification/evidence/evidence.engine";

// Improvement
export {
  buildImprovements,
  buildAllImprovements,
  improvementEngine,
} from "@/features/engineering-verification/improvement/improvement.engine";

// Effectiveness
export {
  analyzeEffectiveness,
  effectivenessEngine,
} from "@/features/engineering-verification/effectiveness/effectiveness.engine";

// Compliance
export {
  assessCompliance,
  assessVerificationCompliance,
  complianceEngine,
} from "@/features/engineering-verification/compliance/compliance.engine";

// Root Cause
export {
  validateRootCause,
  validateAllRootCauses,
  rootCauseValidator,
} from "@/features/engineering-verification/root-cause/root-cause.validator";

// Reopen
export {
  buildReopenPlan,
  buildReopenPlans,
  canReopen,
  reopenEngine,
} from "@/features/engineering-verification/reopen/reopen.engine";

// Builders
export {
  buildVerificationFromTemplate,
  buildVerificationsFromMonitoring,
  rankVerifications,
  computeRankScore,
  verificationBuilder,
} from "@/features/engineering-verification/builders/verification.builder";

export {
  buildVerificationReport,
  verificationReportBuilder,
} from "@/features/engineering-verification/builders/verification-report.builder";

// Registry
export {
  VerificationRegistry,
  verificationRegistry,
} from "@/features/engineering-verification/registry/verification-registry";

export { SEED_VERIFICATION_TEMPLATES } from "@/features/engineering-verification/registry/seed-verification";

// Services
export {
  VerificationService,
  verificationService,
  buildVerificationReportFromMonitoring,
} from "@/features/engineering-verification/services/verification.service";
