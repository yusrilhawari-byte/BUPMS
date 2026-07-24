import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ShiftReportSummary } from "@/features/shift-report/types";

type ShiftSummaryCardProps = {
  summary: ShiftReportSummary;
};

export function ShiftSummaryCard({ summary }: ShiftSummaryCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Shift Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Equipment Inspected" value={String(summary.equipmentInspected)} />
        <Metric label="Checkpoints Completed" value={String(summary.completedCheckpoints)} />
        <Metric label="Coverage" value={`${summary.inspectionCoveragePercent}%`} />
        <Metric label="Variables Collected" value={String(summary.variablesCollected)} />
        <Metric label="Variables Missing" value={String(summary.variablesMissing)} />
        <Metric label="Executions" value={String(summary.engineeringExecutions)} />
        <Metric label="Pipeline Success" value={`${summary.pipelineSuccessRate}%`} />
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
