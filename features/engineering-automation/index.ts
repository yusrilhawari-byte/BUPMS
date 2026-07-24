// Types
export type {
  AutomationScheduleWindow,
  AssignmentRole,
  DependencyRelation,
  EscalationTier,
  AutomationStatus,
  VerificationStatus,
  EngineeringAutomation,
  AutomationExecutionQueueEntry,
  DependencyNode,
  DependencyEdge,
  DependencyGraph,
  AutomationAssignment,
  ChecklistItem,
  AutomationChecklist,
  EscalationTierEntry,
  EscalationPlan,
  VerificationPlan,
  AutomationReport,
  AssignmentTemplate,
  ChecklistItemTemplate,
  EscalationTierTemplate,
  DependencyRuleTemplate,
  AutomationTemplate,
} from "@/features/engineering-automation/types";

// Constants
export {
  AUTOMATION_PRIORITY_WEIGHT,
  SCHEDULE_WINDOW_SCORE,
  ESCALATION_TIER_HOURS,
  ESCALATION_TIER_LABELS,
  ASSIGNMENT_ROLE_LABELS,
  SCHEDULE_WINDOW_LABELS,
  DEFAULT_ASSIGNEE_BY_ROLE,
  MAX_AUTOMATION_SUMMARY_LINES,
  DEFAULT_MAX_REOPEN_ATTEMPTS,
  MANAGER_REQUIRED_RISK_LEVELS,
} from "@/features/engineering-automation/constants";

// Shared
export {
  validateWorkOrderReportInput,
  clamp,
  createValidator,
  type ValidationResult,
} from "@/features/engineering-automation/shared";

// Scheduler
export {
  mapWorkOrderToScheduleWindow,
  computeScheduledAt,
  computeAutomationQueueScore,
  groupByScheduleWindow,
  automationScheduler,
} from "@/features/engineering-automation/scheduler/automation.scheduler";

// Assignment
export {
  buildAssignments,
  groupAssignmentsByRole,
  assignmentEngine,
} from "@/features/engineering-automation/assignment/assignment.engine";

// Dependency
export {
  buildDependencyGraph,
  resolveExecutionOrder,
  findParallelGroups,
  dependencyEngine,
} from "@/features/engineering-automation/dependency/dependency.engine";

// Checklist
export {
  generateChecklist,
  generateChecklists,
  countRequiredItems,
  checklistGenerator,
} from "@/features/engineering-automation/checklist/checklist.generator";

// Escalation
export {
  buildEscalationPlan,
  buildEscalationPlans,
  getNextEscalationTier,
  escalationEngine,
} from "@/features/engineering-automation/escalation/escalation.engine";

// Verification
export {
  buildVerificationPlan,
  buildVerificationPlans,
  evaluateVerificationOutcome,
  verificationEngine,
} from "@/features/engineering-automation/verification/verification.engine";

// Builders
export {
  buildAutomationFromWorkOrder,
  buildAutomationsFromWorkOrders,
  automationBuilder,
} from "@/features/engineering-automation/builders/automation.builder";

export {
  buildAutomationReport,
  automationReportBuilder,
} from "@/features/engineering-automation/builders/automation-report.builder";

// Registry
export {
  AutomationRegistry,
  automationRegistry,
} from "@/features/engineering-automation/registry/automation-registry";

export { SEED_AUTOMATION_TEMPLATES } from "@/features/engineering-automation/registry/seed-automation";

// Services
export {
  AutomationService,
  automationService,
  buildAutomationReportFromWorkOrders,
} from "@/features/engineering-automation/services/automation.service";
