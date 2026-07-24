import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SnapshotValidationSummary } from "@/features/engineering-snapshot/types";

type ValidationSummaryCardProps = {
  summary: SnapshotValidationSummary | null;
};

export function ValidationSummaryCard({ summary }: ValidationSummaryCardProps) {
  if (!summary) return null;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Validation Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Check label="Required Variables" ok={summary.requiredVariablesOk} />
        <Check label="Observation Consistency" ok={summary.observationConsistencyOk} />
        <Check label="Timestamp Consistency" ok={summary.timestampConsistencyOk} />
        <Check label="No Duplicates" ok={summary.duplicateVariables.length === 0} />
        <Field label="Warnings" value={String(summary.warningCount)} />
        <Field label="Alarms" value={String(summary.alarmCount)} />
        {summary.messages.length > 0 ? (
          <ul className="col-span-full list-inside list-disc text-muted-foreground">
            {summary.messages.map((msg) => (
              <li key={msg}>{msg}</li>
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  );
}

function Check({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className={ok ? "font-medium text-emerald-700" : "font-medium text-rose-700"}>
        {ok ? "Pass" : "Fail"}
      </p>
    </div>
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
