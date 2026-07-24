import { aggregateShiftConfidence, aggregateShiftPerformanceDisplay } from "@/features/shift-report/aggregators/confidence.aggregator";
import { aggregateShiftFindings } from "@/features/shift-report/aggregators/finding.aggregator";
import { aggregateShiftEngineeringSummary } from "@/features/shift-report/aggregators/performance.aggregator";
import { aggregateShiftRecommendations } from "@/features/shift-report/aggregators/recommendation.aggregator";
import { aggregateShiftSafetySummary } from "@/features/shift-report/aggregators/safety.aggregator";
import { buildShiftSignatures } from "@/features/shift-report/aggregators/signature.builder";
import { aggregateShiftSummary } from "@/features/shift-report/aggregators/summary.aggregator";
import type {
  EngineeringShiftReport,
  ShiftReportBuildInput,
  ShiftReportExportModel,
} from "@/features/shift-report/types";
import { durationMs, shiftDateFromIso } from "@/features/shift-report/utils";
import { generateId } from "@/lib/core/utils/id";

export function buildEngineeringShiftReport(input: ShiftReportBuildInput): EngineeringShiftReport {
  const now = new Date().toISOString();
  const startedAt = input.route.startedAt ?? input.route.completedAt ?? now;
  const completedAt = input.route.completedAt ?? now;
  const findingsPartial = aggregateShiftFindings(input);
  const recsPartial = aggregateShiftRecommendations(input);

  const reportId = generateId("shift-report");

  return {
    id: reportId,
    reportId,
    routeId: input.route.id,
    plantId: input.route.plantId,
    plantName: input.route.plantName,
    areaId: input.route.areaId,
    areaName: input.route.areaName,
    shift: input.route.shift,
    shiftLabel: input.route.shiftLabel,
    shiftDate: shiftDateFromIso(completedAt),
    operator: input.route.createdByName,
    operatorId: input.route.createdBy,
    supervisor: null,
    startedAt,
    completedAt,
    durationMs: durationMs(startedAt, completedAt),
    status: "pending-approval",
    summary: aggregateShiftSummary(input),
    engineeringSummary: aggregateShiftEngineeringSummary(input),
    safetySummary: aggregateShiftSafetySummary(input),
    performanceSummary: aggregateShiftPerformanceDisplay(input),
    findings: {
      ...findingsPartial,
      ...recsPartial,
      operatorNotes: input.operatorNotes ?? [],
    },
    signatures: buildShiftSignatures(input.route.createdByName, "pending-approval"),
    executionIds: input.executionResults.map((r) => r.executionId),
    createdAt: now,
    updatedAt: now,
  };
}

export function buildShiftReportExportModel(
  report: EngineeringShiftReport
): ShiftReportExportModel {
  const base = {
    report,
    generatedAt: new Date().toISOString(),
    metadata: {
      plantId: report.plantId,
      shiftDate: report.shiftDate,
      reportId: report.reportId,
    },
  };

  return {
    pdf: { ...base, format: "pdf" },
    excel: { ...base, format: "excel" },
    json: { ...base, format: "json" },
  };
}
