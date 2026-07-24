import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardExecutionSummary } from "@/features/live-dashboard/types";
import { formatDuration, formatPercent } from "@/features/live-dashboard/utils";

type ExecutionWidgetProps = {
  summary: DashboardExecutionSummary | null;
};

export function ExecutionWidget({ summary }: ExecutionWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Latest Execution</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
        {!summary ? (
          <p className="text-muted-foreground sm:col-span-2">No execution data.</p>
        ) : (
          <>
            <Field label="Status" value={summary.status} />
            <Field label="Duration" value={formatDuration(summary.durationMs)} />
            <Field label="Pipeline Success" value={formatPercent(summary.pipelineSuccess)} />
            <Field label="Confidence" value={formatPercent(summary.confidence * 100)} />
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
