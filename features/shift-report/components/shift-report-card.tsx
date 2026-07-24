import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportStatusBadge } from "@/features/shift-report/components/report-status-badge";
import type { EngineeringShiftReport } from "@/features/shift-report/types";

type ShiftReportCardProps = {
  report: EngineeringShiftReport;
  onSelect?: (report: EngineeringShiftReport) => void;
};

export function ShiftReportCard({ report, onSelect }: ShiftReportCardProps) {
  return (
    <Card
      className={`rounded-xl border-border/60 ${onSelect ? "cursor-pointer hover:border-primary/40" : ""}`}
      onClick={() => onSelect?.(report)}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">
            {report.plantName} — {report.shiftLabel}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {report.shiftDate} · {report.areaName}
          </p>
        </div>
        <ReportStatusBadge status={report.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Operator" value={report.operator} />
        <Field label="Health" value={String(report.engineeringSummary.averagePlantHealth)} />
        <Field label="Checkpoints" value={String(report.summary.completedCheckpoints)} />
        <Field label="Pipeline Success" value={`${report.summary.pipelineSuccessRate}%`} />
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
