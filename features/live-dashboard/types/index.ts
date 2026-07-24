import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";
import type { EngineeringApprovalReport } from "@/features/engineering-approval/types";
import type { EngineeringShiftReport } from "@/features/shift-report/types";
import type { SystemValidationReport } from "@/features/system-validation/types";
import type { EngineeringExecution } from "@/features/engineering-execution/types";

export type DashboardStatusColor = "green" | "yellow" | "orange" | "red" | "gray";

export type DashboardWidget = {
  widgetId: string;
  title: string;
  value: string;
  status: DashboardStatusColor;
  icon: string;
  priority: number;
  lastUpdated: string;
};

export type DashboardTimelineEntry = {
  id: string;
  type:
    | "observation"
    | "snapshot"
    | "execution"
    | "analysis"
    | "shift-report"
    | "approval"
    | "validation";
  label: string;
  timestamp: string;
  status: DashboardStatusColor;
  detail: string;
};

export type DashboardExecutionSummary = {
  executionId: string;
  status: string;
  durationMs: number;
  pipelineSuccess: number;
  confidence: number;
  completedAt: string | null;
};

export type LiveDashboardReport = {
  id: string;
  dashboardId: string;
  timestamp: string;
  plantHealth: OperatorAnalysisReport["plantHealth"] | null;
  overallStatus: string;
  widgets: DashboardWidget[];
  timeline: DashboardTimelineEntry[];
  recommendations: OperatorAnalysisReport["topRecommendations"];
  alarms: OperatorAnalysisReport["activeAlarms"];
  warnings: string[];
  currentShift: string | null;
  currentOperator: string | null;
  currentRoute: string | null;
  currentCheckpoint: string | null;
  executionSummary: DashboardExecutionSummary | null;
  latestShiftReport: EngineeringShiftReport | null;
  latestApproval: EngineeringApprovalReport | null;
  systemValidation: SystemValidationReport | null;
  analysisReport: OperatorAnalysisReport | null;
  latestExecution: EngineeringExecution | null;
  metadata: {
    refreshSource: string;
    executionCount: number;
    pipelineVersion: string | null;
  };
};

export type DashboardStoreSnapshot = {
  dashboards: LiveDashboardReport[];
};

export type RefreshFingerprint = {
  executionUpdatedAt: string | null;
  shiftReportUpdatedAt: string | null;
  approvalUpdatedAt: string | null;
  validationUpdatedAt: string | null;
};

export type BuildDashboardInput = {
  refreshSource?: string;
};
