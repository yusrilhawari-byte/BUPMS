import type { VerificationStatus } from "@/features/engineering-verification/types/verification.types";

/** Verification score thresholds. */
export const VERIFICATION_SCORE_THRESHOLDS = {
  verified: 80,
  inProgress: 50,
  failed: 30,
} as const;

/** Status from score mapping. */
export const SCORE_TO_STATUS: { min: number; status: VerificationStatus }[] = [
  { min: 80, status: "VERIFIED" },
  { min: 50, status: "IN_PROGRESS" },
  { min: 30, status: "FAILED" },
  { min: 0, status: "PENDING" },
];

/** Effectiveness weight factors. */
export const EFFECTIVENESS_WEIGHTS = {
  completion: 0.3,
  sla: 0.25,
  alertResolution: 0.2,
  compliance: 0.25,
} as const;

/** Ranking score weights. */
export const RANKING_WEIGHTS = {
  score: 0.4,
  severity: 0.3,
  compliance: 0.2,
  reopen: 0.1,
} as const;

/** Default max reopen attempts. */
export const DEFAULT_MAX_REOPEN_ATTEMPTS = 2;

/** Maximum summary lines. */
export const MAX_VERIFICATION_SUMMARY_LINES = 6;

/** Root cause validation confidence threshold. */
export const ROOT_CAUSE_CONFIDENCE_THRESHOLD = 0.6;

/** Compliance rate thresholds. */
export const COMPLIANCE_THRESHOLDS = {
  compliant: 0.9,
  partial: 0.6,
} as const;

/** Severity score for ranking. */
export const SEVERITY_SCORE = {
  CRITICAL: 100,
  WARNING: 60,
  INFO: 20,
} as const;
