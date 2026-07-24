import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EngineeringShiftReport } from "@/features/shift-report/types";

type ShiftWidgetProps = {
  report: EngineeringShiftReport | null;
};

export function ShiftWidget({ report }: ShiftWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Latest Shift Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {!report ? (
          <p className="text-muted-foreground">No shift report generated yet.</p>
        ) : (
          <>
            <Field label="Plant" value={`${report.plantName} — ${report.areaName}`} />
            <Field label="Shift" value={`${report.shiftLabel} · ${report.shiftDate}`} />
            <Field label="Operator" value={report.operator} />
            <Field label="Pipeline Success" value={`${report.summary.pipelineSuccessRate}%`} />
            <Field label="Health" value={String(report.engineeringSummary.averagePlantHealth)} />
          </>
        )}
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
