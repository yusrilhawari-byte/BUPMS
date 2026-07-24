import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";

type ConfidenceCardProps = {
  confidence: number;
};

export function ConfidenceCard({ confidence }: ConfidenceCardProps) {
  const percent = Math.round(confidence * 100);
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Analysis Confidence</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold tabular-nums">{percent}%</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}

type PipelineSummaryCardProps = {
  report: OperatorAnalysisReport;
};

export function PipelineSummaryCard({ report }: PipelineSummaryCardProps) {
  const durationSec =
    report.pipelineDurationMs >= 1000
      ? `${(report.pipelineDurationMs / 1000).toFixed(1)} s`
      : `${report.pipelineDurationMs} ms`;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Execution Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Execution Time" value={durationSec} />
        <Field label="Success" value={report.executionSuccess ? "Yes" : "No"} />
        <Field label="Pipeline Version" value={report.pipelineVersion} />
        <Field label="Last Updated" value={new Date(report.lastUpdated).toLocaleString()} />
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
