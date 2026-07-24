import type { DecisionPriority } from "@/features/engineering-decision/types/decision.types";
import type {
  AssignmentRole,
  AutomationScheduleWindow,
  EscalationTier,
} from "@/features/engineering-automation/types/automation.types";

/** Priority weight for automation queue ranking. */
export const AUTOMATION_PRIORITY_WEIGHT: Record<DecisionPriority, number> = {
  CRITICAL: 100,
  HIGH: 75,
  MEDIUM: 50,
  LOW: 25,
};

/** Schedule window scores for queue ordering. */
export const SCHEDULE_WINDOW_SCORE: Record<AutomationScheduleWindow, number> = {
  TODAY: 100,
  SHUTDOWN: 95,
  TOMORROW: 80,
  PLANNED_OUTAGE: 70,
  THIS_WEEK: 50,
};

/** Escalation tier trigger hours (default). */
export const ESCALATION_TIER_HOURS: Record<EscalationTier, number> = {
  REMINDER: 4,
  ESCALATION: 12,
  CRITICAL: 24,
};

/** Escalation tier labels. */
export const ESCALATION_TIER_LABELS: Record<EscalationTier, string> = {
  REMINDER: "Reminder",
  ESCALATION: "Escalation",
  CRITICAL: "Critical",
};

/** Assignment role labels. */
export const ASSIGNMENT_ROLE_LABELS: Record<AssignmentRole, string> = {
  OPERATOR: "Operator",
  SUPERVISOR: "Supervisor",
  MANAGER: "Manager",
  VENDOR: "Vendor",
};

/** Schedule window labels. */
export const SCHEDULE_WINDOW_LABELS: Record<AutomationScheduleWindow, string> = {
  TODAY: "Today",
  TOMORROW: "Tomorrow",
  THIS_WEEK: "This Week",
  PLANNED_OUTAGE: "Planned Outage",
  SHUTDOWN: "Shutdown",
};

/** Default assignee names by role. */
export const DEFAULT_ASSIGNEE_BY_ROLE: Record<AssignmentRole, string> = {
  OPERATOR: "Shift Operator",
  SUPERVISOR: "Shift Supervisor",
  MANAGER: "Plant Manager",
  VENDOR: "Approved Vendor",
};

/** Maximum summary lines. */
export const MAX_AUTOMATION_SUMMARY_LINES = 6;

/** Default max reopen attempts. */
export const DEFAULT_MAX_REOPEN_ATTEMPTS = 2;

/** Risk level requiring manager assignment. */
export const MANAGER_REQUIRED_RISK_LEVELS = ["CRITICAL", "HIGH"] as const;
