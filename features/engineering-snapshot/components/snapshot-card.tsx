import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SnapshotStatusBadge } from "@/features/engineering-snapshot/components/snapshot-status-badge";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";
import { isPipelineEligibleSnapshot } from "@/features/engineering-snapshot/utils";

type SnapshotCardProps = {
  snapshot: EngineeringSnapshot;
};

export function SnapshotCard({ snapshot }: SnapshotCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">{snapshot.equipmentName}</CardTitle>
          <p className="text-xs text-muted-foreground">
            {snapshot.shiftLabel} · {snapshot.observationCount} observations
          </p>
        </div>
        <SnapshotStatusBadge status={snapshot.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Variables" value={String(snapshot.engineeringVariables.length)} />
        <Field label="Plant / Area" value={`${snapshot.plantName} / ${snapshot.areaName}`} />
        <Field label="Operator" value={snapshot.operatorName} />
        <Field
          label="Pipeline"
          value={isPipelineEligibleSnapshot(snapshot) ? "Eligible" : "Not eligible"}
        />
        {snapshot.committedAt ? (
          <Field label="Committed" value={new Date(snapshot.committedAt).toLocaleString()} />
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
