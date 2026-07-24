import type { Timestamp } from "@/lib/core/types/common";
import type { DecisionPriority } from "@/features/engineering-decision/types/decision.types";

/** Automation schedule window. */
export type AutomationScheduleWindow =
  | "TODAY"
  | "TOMORROW"
  | "THIS_WEEK"
  | "PLANNED_OUTAGE"
  | "SHUTDOWN";

/** Assignment role for automation execution. */
export type AssignmentRole = "OPERATOR" | "SUPERVISOR" | "MANAGER" | "VENDOR";

/** Dependency relation between automations. */
export type DependencyRelation = "BLOCKS" | "REQUIRES" | "PARALLEL";

/** Escalation tier progression. */
export type EscalationTier = "REMINDER" | "ESCALATION" | "CRITICAL";

/** Automation lifecycle status. */
export type AutomationStatus =
  | "PENDING"
  | "SCHEDULED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "FAILED"
  | "REOPENED";

/** Verification outcome status. */
export type VerificationStatus = "PENDING" | "VERIFIED" | "FAILED" | "REOPENED";

/** Engineering automation output. */
export type EngineeringAutomation = {
  id: string;
  code: string;
  title: string;
  workOrderCode: string;
  workOrderId: string;
  scheduleWindow: AutomationScheduleWindow;
  priority: DecisionPriority;
  assignments: AutomationAssignment[];
  checklistId: string;
  escalationPlanId: string;
  verificationPlanId: string;
  verificationRequired: boolean;
  status: AutomationStatus;
  scheduledAt: string;
  estimatedDuration: string;
  dependencyCodes: string[];
  metadata?: Record<string, unknown>;
};

/** Execution queue entry for automation. */
export type AutomationExecutionQueueEntry = {
  position: number;
  automationId: string;
  automationCode: string;
  workOrderCode: string;
  scheduleWindow: AutomationScheduleWindow;
  priorityScore: number;
};

/** Dependency graph node. */
export type DependencyNode = {
  id: string;
  automationCode: string;
  workOrderCode: string;
  dependencies: string[];
  dependents: string[];
  executionOrder: number;
};

/** Dependency graph edge. */
export type DependencyEdge = {
  from: string;
  to: string;
  relation: DependencyRelation;
};

/** Dependency graph output. */
export type DependencyGraph = {
  nodes: DependencyNode[];
  edges: DependencyEdge[];
};

/** Role assignment for automation. */
export type AutomationAssignment = {
  id: string;
  automationId: string;
  automationCode: string;
  role: AssignmentRole;
  assignee: string;
  department: string;
  responsibility: string;
  isPrimary: boolean;
};

/** Checklist item. */
export type ChecklistItem = {
  id: string;
  order: number;
  description: string;
  required: boolean;
  category: string;
};

/** Template-based automation checklist. */
export type AutomationChecklist = {
  id: string;
  automationId: string;
  automationCode: string;
  templateCode: string;
  title: string;
  items: ChecklistItem[];
};

/** Escalation tier entry. */
export type EscalationTierEntry = {
  tier: EscalationTier;
  triggerAfterHours: number;
  notifyRoles: AssignmentRole[];
  action: string;
};

/** Escalation plan for automation. */
export type EscalationPlan = {
  id: string;
  automationId: string;
  automationCode: string;
  tiers: EscalationTierEntry[];
};

/** Verification plan for automation. */
export type VerificationPlan = {
  id: string;
  automationId: string;
  automationCode: string;
  criteria: string[];
  checklistItems: string[];
  reopenOnFailure: boolean;
  maxReopenAttempts: number;
  status: VerificationStatus;
};

/** Automation report output. */
export type AutomationReport = {
  automations: EngineeringAutomation[];
  executionQueue: AutomationExecutionQueueEntry[];
  dependencyGraph: DependencyGraph;
  assignments: AutomationAssignment[];
  checklists: AutomationChecklist[];
  escalations: EscalationPlan[];
  verificationPlan: VerificationPlan[];
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Default assignment template. */
export type AssignmentTemplate = {
  role: AssignmentRole;
  department: string;
  responsibility: string;
  isPrimary: boolean;
};

/** Checklist item template. */
export type ChecklistItemTemplate = {
  description: string;
  required: boolean;
  category: string;
};

/** Escalation tier template. */
export type EscalationTierTemplate = {
  tier: EscalationTier;
  triggerAfterHours: number;
  notifyRoles: AssignmentRole[];
  action: string;
};

/** Dependency rule template. */
export type DependencyRuleTemplate = {
  dependsOnWorkOrderCode: string;
  relation: DependencyRelation;
};

/** Automation template in registry. */
export type AutomationTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  workOrderCodes: string[];
  scheduleWindow: AutomationScheduleWindow;
  defaultAssignments: AssignmentTemplate[];
  checklistTemplate: ChecklistItemTemplate[];
  escalationTiers: EscalationTierTemplate[];
  verificationCriteria: string[];
  reopenOnFailure: boolean;
  maxReopenAttempts: number;
  dependencyRules: DependencyRuleTemplate[];
  tags: string[];
};
