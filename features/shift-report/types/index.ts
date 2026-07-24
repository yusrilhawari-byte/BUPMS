import type { ShiftType } from "@/features/engineering-variable-registry/types";
import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";
import type { EngineeringExecutionResult } from "@/features/engineering-execution/types/execution-result";

export type ShiftReportStatus = "draft" | "pending-approval" | "approved" | "rejected";

export type ShiftReportSummary = {
  equipmentInspected: number;
  completedCheckpoints: number;
  inspectionCoveragePercent: number;
  variablesCollected: number;
  variablesMissing: number;
  engineeringExecutions: number;
  pipelineSuccessRate: number;
};

export type ShiftEngineeringSummary = {
  averagePlantHealth: number;
  averageBoilerEfficiency: number | null;
  averageSteamPressure: string | null;
  averageSteamTemperature: string | null;
  averageFuelConsumption: string | null;
  averageWaterQuality: string | null;
  averageConfidence: number;
};

export type ShiftSafetySummary = {
  trips: number;
  interlocks: number;
  criticalAlarms: number;
  highAlarms: number;
  warnings: number;
  abnormalEvents: string[];
};

export type ShiftPerformanceSummary = {
  steamProduction: string | null;
  fuelUsage: string | null;
  efficiencyTrend: string;
  combustionStatus: string;
  waterTreatmentStatus: string;
};

export type ShiftFindingsSummary = {
  topFindings: Array<{ id: string; title: string; severity: string }>;
  topRecommendations: Array<{ id: string; title: string; priority: string }>;
  priorityActions: Array<{ id: string; title: string; urgency: string }>;
  recurringIssues: string[];
  operatorNotes: string[];
};

export type ShiftReportSignatures = {
  operator: string | null;
  supervisor: string | null;
  engineering: string | null;
  approvedAt: string | null;
};

export type EngineeringShiftReport = {
  id: string;
  reportId: string;
  routeId: string | null;
  plantId: string;
  plantName: string;
  areaId: string;
  areaName: string;
  shift: ShiftType;
  shiftLabel: string;
  shiftDate: string;
  operator: string;
  operatorId: string;
  supervisor: string | null;
  startedAt: string;
  completedAt: string;
  durationMs: number;
  status: ShiftReportStatus;
  summary: ShiftReportSummary;
  engineeringSummary: ShiftEngineeringSummary;
  safetySummary: ShiftSafetySummary;
  performanceSummary: ShiftPerformanceSummary;
  findings: ShiftFindingsSummary;
  signatures: ShiftReportSignatures;
  executionIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type ShiftReportBuildInput = {
  route: {
    id: string;
    plantId: string;
    plantName: string;
    areaId: string;
    areaName: string;
    shift: ShiftType;
    shiftLabel: string;
    startedAt: string | null;
    completedAt: string | null;
    createdBy: string;
    createdByName: string;
    checkpoints: Array<{
      id: string;
      equipmentId: string;
      equipmentName: string;
      missionId: string | null;
      status: string;
      completedAt: string | null;
    }>;
  };
  executionResults: EngineeringExecutionResult[];
  analysisReports: OperatorAnalysisReport[];
  operatorNotes?: string[];
};

export type ShiftReportQuery = {
  plantId?: string;
  areaId?: string;
  shift?: ShiftType;
  shiftDate?: string;
  operatorId?: string;
  status?: ShiftReportStatus | "all";
  routeId?: string;
};

export type ShiftReportStoreSnapshot = {
  reports: EngineeringShiftReport[];
};

/** Export-ready payloads — export engines consume these without recalculating. */
export type ShiftReportExportPayload = {
  format: "pdf" | "excel" | "json";
  report: EngineeringShiftReport;
  generatedAt: string;
  metadata: Record<string, string>;
};

export type ShiftReportExportModel = {
  pdf: ShiftReportExportPayload;
  excel: ShiftReportExportPayload;
  json: ShiftReportExportPayload;
};
