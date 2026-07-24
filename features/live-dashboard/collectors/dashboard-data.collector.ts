import { engineeringApprovalService } from "@/features/engineering-approval/services";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { operatorAnalysisService } from "@/features/operator-analysis/services";
import { engineeringShiftReportService } from "@/features/shift-report/services";
import { systemValidationService } from "@/features/system-validation/services";
import type { RefreshFingerprint } from "@/features/live-dashboard/types";

export type DashboardCollectedData = {
  latestExecution: ReturnType<typeof engineeringExecutionService.listExecutions>[number] | null;
  analysisReport: ReturnType<typeof operatorAnalysisService.buildAnalysisFromQuery>;
  latestShiftReport: ReturnType<typeof engineeringShiftReportService.listReports>[number] | null;
  latestApproval: ReturnType<typeof engineeringApprovalService.listApprovals>[number] | null;
  latestValidation: ReturnType<typeof systemValidationService.listReports>[number] | null;
  executionCount: number;
  fingerprint: RefreshFingerprint;
};

/** Collects read-only data from approved public service APIs only. */
export function collectDashboardData(): DashboardCollectedData {
  const executions = engineeringExecutionService.listExecutions();
  const completedExecutions = executions.filter(
    (e) =>
      e.status === "completed" ||
      e.status === "completed-with-warning" ||
      e.status === "running"
  );
  const latestExecution = completedExecutions[0] ?? executions[0] ?? null;

  const analysisReport = latestExecution
    ? operatorAnalysisService.buildAnalysisFromQuery({ executionId: latestExecution.id })
    : null;

  const shiftReports = engineeringShiftReportService.listReports();
  const latestShiftReport = shiftReports[0] ?? null;

  const approvals = engineeringApprovalService.listApprovals();
  const latestApproval = approvals[0] ?? null;

  const validations = systemValidationService.listReports();
  const latestValidation = validations[0] ?? null;

  const fingerprint: RefreshFingerprint = {
    executionUpdatedAt: latestExecution?.updatedAt ?? latestExecution?.completedAt ?? null,
    shiftReportUpdatedAt: latestShiftReport?.completedAt ?? null,
    approvalUpdatedAt: latestApproval?.updatedAt ?? null,
    validationUpdatedAt: latestValidation?.timestamp ?? null,
  };

  return {
    latestExecution,
    analysisReport,
    latestShiftReport,
    latestApproval,
    latestValidation,
    executionCount: executions.length,
    fingerprint,
  };
}

export function computeRefreshFingerprint(): RefreshFingerprint {
  return collectDashboardData().fingerprint;
}

export function fingerprintsChanged(
  previous: RefreshFingerprint | null,
  current: RefreshFingerprint
): boolean {
  if (!previous) return true;
  return (
    previous.executionUpdatedAt !== current.executionUpdatedAt ||
    previous.shiftReportUpdatedAt !== current.shiftReportUpdatedAt ||
    previous.approvalUpdatedAt !== current.approvalUpdatedAt ||
    previous.validationUpdatedAt !== current.validationUpdatedAt
  );
}
