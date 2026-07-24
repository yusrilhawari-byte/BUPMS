import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExecutionStatusBadge } from "@/features/engineering-execution/components/execution-status-badge";
import type { EngineeringExecution } from "@/features/engineering-execution/types";

type ExecutionCardProps = {
  execution: EngineeringExecution;
  selected?: boolean;
  onSelect?: (execution: EngineeringExecution) => void;
};

export function ExecutionCard({ execution, selected, onSelect }: ExecutionCardProps) {
  const { context, journal } = execution;

  return (
    <Card
      className={`rounded-xl border-border/60 ${selected ? "ring-2 ring-primary" : ""} ${onSelect ? "cursor-pointer" : ""}`}
      onClick={() => onSelect?.(execution)}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">{context.equipmentName}</CardTitle>
          <p className="text-xs text-muted-foreground">
            {context.shiftLabel} · {journal.executedStages.length} stages executed
          </p>
        </div>
        <ExecutionStatusBadge status={execution.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Snapshot" value={execution.snapshotId.slice(0, 12)} />
        <Field label="Pipeline" value={execution.pipelineVersion} />
        <Field label="Operator" value={context.operatorName} />
        <Field label="Duration" value={formatDuration(journal.durationMs)} />
        {execution.startedAt ? (
          <Field label="Started" value={new Date(execution.startedAt).toLocaleString()} />
        ) : null}
        {execution.completedAt ? (
          <Field label="Completed" value={new Date(execution.completedAt).toLocaleString()} />
        ) : null}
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

function formatDuration(ms: number): string {
  if (ms <= 0) return "—";
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}
