import type {
  ExecutionCategory,
  PermitType,
  ShutdownCategory,
  WorkOrderRiskLevel,
} from "@/features/engineering-work-order/types/work-order.types";
import type { DecisionPriority } from "@/features/engineering-decision/types/decision.types";

/** Priority weight matrix for queue ranking. */
export const WORK_ORDER_PRIORITY_WEIGHT: Record<DecisionPriority, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Execution category scores. */
export const EXECUTION_CATEGORY_SCORE: Record<ExecutionCategory, number> = {
  CRITICAL: 100,
  SHUTDOWN: 90,
  PLANNED: 60,
  ROUTINE: 40,
  DEFERRED: 20,
};

/** Permit type labels. */
export const PERMIT_TYPE_LABELS: Record<PermitType, string> = {
  HOT_WORK: "Hot Work Permit",
  CONFINED_SPACE: "Confined Space Entry Permit",
  HEIGHT: "Working at Height Permit",
  ELECTRICAL: "Electrical Isolation Permit",
  GENERAL: "General Work Permit",
  NONE: "No Permit Required",
};

/** Shutdown category labels. */
export const SHUTDOWN_CATEGORY_LABELS: Record<ShutdownCategory, string> = {
  EMERGENCY: "Emergency Shutdown",
  PLANNED: "Planned Outage",
  PARTIAL: "Partial Shutdown",
  NONE: "No Shutdown Required",
};

/** Default manpower by difficulty. */
export const MANPOWER_DEFAULTS: Record<string, number> = {
  low: 2,
  medium: 4,
  high: 6,
};

/** Manhours per person per shift. */
export const HOURS_PER_SHIFT = 8;

/** Maximum summary lines. */
export const MAX_WORK_ORDER_SUMMARY_LINES = 5;

/** Risk level from decision priority mapping. */
export const PRIORITY_TO_RISK: Record<DecisionPriority, WorkOrderRiskLevel> = {
  CRITICAL: "CRITICAL",
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
};

/** Downtime formatting thresholds (hours). */
export const DOWNTIME_THRESHOLDS = {
  hours: 8,
  days: 24,
} as const;
