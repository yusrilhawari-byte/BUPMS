import type { Timestamp } from "@/lib/core/types/common";

/** Work order category. */
export type WorkOrderCategory =
  | "combustion"
  | "boiler"
  | "maintenance"
  | "operations"
  | "safety"
  | "steam"
  | "water"
  | "energy"
  | "shutdown"
  | "electrical";

/** Execution category for queue placement. */
export type ExecutionCategory = "CRITICAL" | "PLANNED" | "SHUTDOWN" | "ROUTINE" | "DEFERRED";

/** Work order lifecycle status. */
export type WorkOrderStatus =
  | "DRAFT"
  | "PLANNED"
  | "SCHEDULED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

/** Permit type required for execution. */
export type PermitType =
  | "HOT_WORK"
  | "CONFINED_SPACE"
  | "HEIGHT"
  | "ELECTRICAL"
  | "GENERAL"
  | "NONE";

/** Shutdown category. */
export type ShutdownCategory = "EMERGENCY" | "PLANNED" | "PARTIAL" | "NONE";

/** Work order risk level. */
export type WorkOrderRiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

/** Execution plan output. */
export type ExecutionPlan = {
  duration: string;
  durationHours: number;
  manpower: number;
  department: string;
  skill: string;
  window: string;
  manhours: number;
};

/** Engineering work order output. */
export type EngineeringWorkOrder = {
  id: string;
  code: string;
  title: string;
  category: WorkOrderCategory;
  linkedDecision: string;
  priority: import("@/features/engineering-decision/types/decision.types").DecisionPriority;
  executionCategory: ExecutionCategory;
  estimatedDuration: string;
  estimatedCost: number;
  estimatedDowntime: string;
  requiredSkill: string;
  requiredDepartment: string;
  requiredManpower: number;
  requiredTools: string[];
  requiredSpareParts: string[];
  shutdownRequired: boolean;
  permitRequired: boolean;
  lotoRequired: boolean;
  riskLevel: WorkOrderRiskLevel;
  executionSteps: string[];
  verificationChecklist: string[];
  completionCriteria: string[];
  status: WorkOrderStatus;
  queuePosition?: number;
  metadata?: Record<string, unknown>;
};

/** Work order report output. */
export type WorkOrderReport = {
  workOrders: EngineeringWorkOrder[];
  criticalWorkOrders: EngineeringWorkOrder[];
  plannedWorkOrders: EngineeringWorkOrder[];
  shutdownWorkOrders: EngineeringWorkOrder[];
  totalEstimatedCost: number;
  totalEstimatedDowntime: number;
  totalManhours: number;
  executionQueue: EngineeringWorkOrder[];
  summary: string[];
  timestamp: Timestamp;
  metadata?: Record<string, unknown>;
};

/** Work order template in registry. */
export type WorkOrderTemplate = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: WorkOrderCategory;
  decisionCodes: string[];
  executionCategory: ExecutionCategory;
  basePriority: import("@/features/engineering-decision/types/decision.types").DecisionPriority;
  estimatedDurationHours: number;
  estimatedCostMultiplier: number;
  estimatedDowntimeHours: number;
  requiredSkill: string;
  requiredDepartment: string;
  baseManpower: number;
  defaultTools: string[];
  defaultSpareParts: string[];
  shutdownRequired: boolean;
  permitType: PermitType;
  lotoRequired: boolean;
  riskLevel: WorkOrderRiskLevel;
  executionSteps: string[];
  verificationChecklist: string[];
  completionCriteria: string[];
  tags: string[];
};

/** Permit evaluation result. */
export type PermitRequirement = {
  permitRequired: boolean;
  permitType: PermitType;
  lotoRequired: boolean;
  notes: string;
};

/** Resource estimate result. */
export type ResourceEstimate = {
  manpower: number;
  tools: string[];
  spareParts: string[];
  manhours: number;
  estimatedCost: number;
};
