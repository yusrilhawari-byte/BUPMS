import { engineeringApprovalService } from "@/features/engineering-approval/services";
import { engineeringExecutionService } from "@/features/engineering-execution/services";
import { liveDashboardService } from "@/features/live-dashboard/services";
import { operatorAnalysisService } from "@/features/operator-analysis/services";
import { engineeringShiftReportService } from "@/features/shift-report/services";
import { systemValidationService } from "@/features/system-validation/services";
import type { ExportInput, ResolvedReport } from "@/features/report-export/types";

/** Resolves existing reports from public service APIs — read-only, no engine calls. */
export function resolveReport(input: ExportInput): ResolvedReport {
  const { reportType, reportId } = input;

  switch (reportType) {
    case "engineering-execution": {
      const execution = engineeringExecutionService.findExecution(reportId);
      if (!execution) throw new Error("Execution report not found.");
      const result = engineeringExecutionService.getExecutionResult(reportId);
      return {
        reportType,
        reportId,
        title: "Engineering Execution Report",
        subtitle: `${execution.context.equipmentName} · ${execution.status}`,
        data: { execution, result },
        metadata: {
          executionId: execution.id,
          snapshotId: execution.snapshotId,
          status: execution.status,
          plantName: execution.context.plantName,
        },
      };
    }

    case "operator-analysis": {
      const report = operatorAnalysisService.buildAnalysisFromQuery({ executionId: reportId });
      if (!report) throw new Error("Operator analysis report not found.");
      return {
        reportType,
        reportId,
        title: "Operator Analysis Report",
        subtitle: `Health: ${report.plantHealth.label}`,
        data: report,
        metadata: {
          executionId: report.executionId,
          snapshotId: report.snapshotId,
          healthScore: String(Math.round(report.plantHealth.score)),
        },
      };
    }

    case "shift-report": {
      const exportModel = engineeringShiftReportService.exportReport(reportId);
      const report = exportModel?.pdf.report ?? engineeringShiftReportService.findReport(reportId);
      if (!report) throw new Error("Shift report not found.");
      return {
        reportType,
        reportId,
        title: "Engineering Shift Report",
        subtitle: `${report.plantName} — ${report.shiftLabel}`,
        data: report,
        metadata: {
          reportId: report.reportId,
          shiftDate: report.shiftDate,
          operator: report.operator,
        },
      };
    }

    case "engineering-approval": {
      const approval = engineeringApprovalService.findApproval(reportId);
      if (!approval) throw new Error("Approval report not found.");
      return {
        reportType,
        reportId,
        title: "Engineering Approval Report",
        subtitle: approval.approvalStatus.replace(/-/g, " "),
        data: approval,
        metadata: {
          approvalId: approval.approvalId,
          reportId: approval.reportId,
          status: approval.approvalStatus,
        },
      };
    }

    case "system-validation": {
      const validation = systemValidationService.findReport(reportId);
      if (!validation) throw new Error("Validation report not found.");
      return {
        reportType,
        reportId,
        title: "System Validation Report",
        subtitle: `${validation.overallScore}% · ${validation.overallStatus}`,
        data: validation,
        metadata: {
          validationId: validation.validationId,
          overallScore: String(validation.overallScore),
          overallStatus: validation.overallStatus,
        },
      };
    }

    case "live-dashboard": {
      const dashboard =
        liveDashboardService.findDashboard(reportId) ?? liveDashboardService.getLatest();
      if (!dashboard) throw new Error("Live dashboard report not found.");
      return {
        reportType,
        reportId: dashboard.dashboardId,
        title: "Live Dashboard Report",
        subtitle: dashboard.overallStatus,
        data: dashboard,
        metadata: {
          dashboardId: dashboard.dashboardId,
          overallStatus: dashboard.overallStatus,
          executionCount: String(dashboard.metadata.executionCount),
        },
      };
    }

    default:
      throw new Error(`Unsupported report type: ${reportType}`);
  }
}

export function listAvailableReports(reportType: ExportInput["reportType"]): Array<{ id: string; label: string }> {
  switch (reportType) {
    case "engineering-execution":
      return engineeringExecutionService.listExecutions().map((e) => ({
        id: e.id,
        label: `${e.context.equipmentName} · ${e.status}`,
      }));
    case "operator-analysis":
      return engineeringExecutionService
        .listExecutions()
        .filter((e) => e.status === "completed" || e.status === "completed-with-warning")
        .map((e) => ({
          id: e.id,
          label: `${e.context.equipmentName} · analysis`,
        }));
    case "shift-report":
      return engineeringShiftReportService.listReports().map((r) => ({
        id: r.reportId,
        label: `${r.plantName} — ${r.shiftLabel}`,
      }));
    case "engineering-approval":
      return engineeringApprovalService.listApprovals().map((a) => ({
        id: a.approvalId,
        label: `${a.shiftReportSnapshot.plantName} · ${a.approvalStatus}`,
      }));
    case "system-validation":
      return systemValidationService.listReports().map((v) => ({
        id: v.validationId,
        label: `${v.overallStatus} · ${v.overallScore}%`,
      }));
    case "live-dashboard": {
      const latest = liveDashboardService.findDashboard();
      return latest ? [{ id: latest.dashboardId, label: `Dashboard · ${latest.timestamp}` }] : [];
    }
    default:
      return [];
  }
}
