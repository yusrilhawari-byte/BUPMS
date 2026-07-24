import { ShiftSummaryCard } from "@/features/shift-report/components/shift-summary-card";
import { PerformanceSummaryCard } from "@/features/shift-report/components/performance-summary-card";
import { SafetySummaryCard } from "@/features/shift-report/components/safety-summary-card";
import {
  FindingSummaryCard,
  RecommendationSummaryCard,
} from "@/features/shift-report/components/recommendation-summary-card";
import { SignatureCard } from "@/features/shift-report/components/signature-card";
import { ApprovalStatusBadge } from "@/features/shift-report/components/report-status-badge";
import type { EngineeringShiftReport } from "@/features/shift-report/types";

type ShiftReportPreviewProps = {
  report: EngineeringShiftReport;
  onApprove?: () => void;
  canApprove?: boolean;
  compact?: boolean;
};

export function ShiftReportPreview({
  report,
  onApprove,
  canApprove,
  compact = false,
}: ShiftReportPreviewProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-border/60 bg-card p-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Engineering Shift Report</h2>
          <p className="text-sm text-muted-foreground">
            {report.plantName} · {report.areaName} · {report.shiftLabel} · {report.shiftDate}
          </p>
          <p className="text-xs text-muted-foreground">
            Operator: {report.operator} · Duration{" "}
            {Math.round(report.durationMs / 60000)} min
          </p>
        </div>
        <ApprovalStatusBadge status={report.status} />
      </header>

      <ShiftSummaryCard summary={report.summary} />

      {!compact ? (
        <>
          <PerformanceSummaryCard
            engineering={report.engineeringSummary}
            performance={report.performanceSummary}
          />
          <SafetySummaryCard safety={report.safetySummary} />
          <div className="grid gap-4 lg:grid-cols-2">
            <FindingSummaryCard findings={report.findings} />
            <RecommendationSummaryCard findings={report.findings} />
          </div>
        </>
      ) : null}

      <SignatureCard report={report} onApprove={onApprove} canApprove={canApprove} />
    </section>
  );
}
