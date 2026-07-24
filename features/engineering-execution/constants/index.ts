import type { ExecutionStatus, PipelineStageId } from "@/features/engineering-execution/types";

export const EXECUTION_STORAGE_KEY = "bupms-engineering-execution-v1";

export const EXECUTION_ROUTES = {
  hub: "/executions",
  detail: (id: string) => `/executions?id=${id}`,
} as const;

export const EXECUTION_PERMISSIONS = {
  read: "execution.read",
  execute: "execution.execute",
  manage: "execution.manage",
} as const;

export const PIPELINE_VERSION = "bupms-eip-v1";

export const PIPELINE_STAGES: Array<{ id: PipelineStageId; label: string }> = [
  { id: "calculation", label: "Calculation" },
  { id: "performance", label: "Performance" },
  { id: "rule", label: "Rule" },
  { id: "finding", label: "Finding" },
  { id: "recommendation", label: "Recommendation" },
  { id: "knowledge", label: "Knowledge" },
  { id: "prediction", label: "Prediction" },
  { id: "decision", label: "Decision" },
  { id: "work-order", label: "Work Order" },
  { id: "automation", label: "Automation" },
  { id: "execution-runtime", label: "Execution Runtime" },
  { id: "monitoring", label: "Monitoring" },
  { id: "verification", label: "Verification" },
  { id: "feedback", label: "Feedback" },
  { id: "knowledge-reinjection", label: "Knowledge Reinjection" },
  { id: "adaptive-intelligence", label: "Adaptive Intelligence" },
  { id: "ai-optimization", label: "AI Optimization" },
  { id: "engineering-plant-state", label: "Engineering Plant State" },
  { id: "digital-twin", label: "Digital Twin" },
  { id: "fleet-intelligence", label: "Fleet Intelligence" },
  { id: "enterprise-intelligence", label: "Enterprise Intelligence" },
];

/** All pipeline stages dispatch through live adapters. */
export const APPLICATION_DISPATCH_STAGES = new Set<PipelineStageId>(PIPELINE_STAGES.map((s) => s.id));

export const EXECUTION_STATUS_LABELS: Record<ExecutionStatus, string> = {
  pending: "Pending",
  running: "Running",
  completed: "Completed",
  "completed-with-warning": "Completed With Warning",
  failed: "Failed",
  cancelled: "Cancelled",
};

export const EXECUTION_STATUS_COLORS: Record<ExecutionStatus, string> = {
  pending: "bg-slate-100 text-slate-700 border-slate-200",
  running: "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "completed-with-warning": "bg-amber-100 text-amber-700 border-amber-200",
  failed: "bg-rose-100 text-rose-700 border-rose-200",
  cancelled: "bg-gray-100 text-gray-500 border-gray-200",
};

export const IMMUTABLE_JOURNAL_STATUSES: ExecutionStatus[] = [
  "completed",
  "completed-with-warning",
  "failed",
  "cancelled",
];
