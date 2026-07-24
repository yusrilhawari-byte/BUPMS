// Types
export type {
  WorkOrderCategory,
  ExecutionCategory,
  WorkOrderStatus,
  PermitType,
  ShutdownCategory,
  WorkOrderRiskLevel,
  ExecutionPlan,
  EngineeringWorkOrder,
  WorkOrderReport,
  WorkOrderTemplate,
  PermitRequirement,
  ResourceEstimate,
} from "@/features/engineering-work-order/types";

// Constants
export {
  WORK_ORDER_PRIORITY_WEIGHT,
  EXECUTION_CATEGORY_SCORE,
  PERMIT_TYPE_LABELS,
  SHUTDOWN_CATEGORY_LABELS,
  MANPOWER_DEFAULTS,
  HOURS_PER_SHIFT,
  MAX_WORK_ORDER_SUMMARY_LINES,
  PRIORITY_TO_RISK,
} from "@/features/engineering-work-order/constants";

// Shared
export {
  validateDecisionReportInput,
  clamp,
  formatDuration,
  formatDowntime,
} from "@/features/engineering-work-order/shared";

// Planner
export {
  buildExecutionPlan,
  executionPlanner,
} from "@/features/engineering-work-order/planner/execution.planner";

// Permit
export {
  evaluatePermitRequirements,
  permitEngine,
} from "@/features/engineering-work-order/permit/permit.engine";

// Resources
export {
  estimateResources,
  resourceEstimator,
} from "@/features/engineering-work-order/resources/resource.estimator";

// Scheduler
export {
  computeQueueScore,
  buildExecutionQueue,
  groupShutdownWorkOrders,
  mapDecisionToExecutionCategory,
  filterByExecutionCategory,
  workOrderScheduler,
} from "@/features/engineering-work-order/scheduler/work-order.scheduler";

// Builders
export {
  buildWorkOrderFromDecision,
  buildWorkOrdersFromDecisions,
  workOrderBuilder,
} from "@/features/engineering-work-order/builders/work-order.builder";

export {
  buildWorkOrderReport,
  workOrderReportBuilder,
} from "@/features/engineering-work-order/builders/work-order-report.builder";

// Registry
export {
  WorkOrderRegistry,
  workOrderRegistry,
} from "@/features/engineering-work-order/registry/work-order-registry";

export { SEED_WORK_ORDER_TEMPLATES } from "@/features/engineering-work-order/registry/seed-work-orders";

// Services
export {
  WorkOrderService,
  workOrderService,
  buildWorkOrderReportFromDecisions,
} from "@/features/engineering-work-order/services/work-order.service";
