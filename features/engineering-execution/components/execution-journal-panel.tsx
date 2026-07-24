import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExecutionJournal } from "@/features/engineering-execution/types";

type ExecutionJournalPanelProps = {
  journal: ExecutionJournal;
};

export function ExecutionJournalPanel({ journal }: ExecutionJournalPanelProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Execution Journal</CardTitle>
        <p className="text-xs text-muted-foreground">
          {journal.immutable ? "Sealed — immutable record" : "Open — execution in progress"}
        </p>
      </CardHeader>
      <CardContent className="grid gap-4 text-sm">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <JournalField label="Execution ID" value={journal.executionId} />
          <JournalField label="Snapshot ID" value={journal.snapshotId} />
          <JournalField label="Pipeline Version" value={journal.pipelineVersion} />
          <JournalField label="Start" value={formatTime(journal.executionStart)} />
          <JournalField label="End" value={formatTime(journal.executionEnd)} />
          <JournalField label="Duration" value={formatDuration(journal.durationMs)} />
          <JournalField label="Success" value={journal.success ? "Yes" : "No"} />
          <JournalField label="Executed Stages" value={String(journal.executedStages.length)} />
          <JournalField label="Skipped Stages" value={String(journal.skippedStages.length)} />
        </div>

        {journal.warnings.length > 0 ? (
          <MessageList title="Warnings" items={journal.warnings} tone="warning" />
        ) : null}
        {journal.errors.length > 0 ? (
          <MessageList title="Errors" items={journal.errors} tone="error" />
        ) : null}
      </CardContent>
    </Card>
  );
}

function JournalField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium break-all">{value}</p>
    </div>
  );
}

function MessageList({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "warning" | "error";
}) {
  const color = tone === "warning" ? "text-amber-700" : "text-rose-700";
  return (
    <div>
      <p className={`mb-1 text-xs font-medium ${color}`}>{title}</p>
      <ul className="list-inside list-disc space-y-1 text-xs">
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function formatTime(value: string | null): string {
  return value ? new Date(value).toLocaleString() : "—";
}

function formatDuration(ms: number): string {
  if (ms <= 0) return "—";
  if (ms < 1000) return `${ms} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}
