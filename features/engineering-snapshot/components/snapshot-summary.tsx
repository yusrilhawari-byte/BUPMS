import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

type SnapshotSummaryProps = {
  snapshot: EngineeringSnapshot | null;
};

export function SnapshotSummary({ snapshot }: SnapshotSummaryProps) {
  if (!snapshot) {
    return (
      <Card className="rounded-xl border-border/60">
        <CardContent className="py-6 text-sm text-muted-foreground">No active snapshot.</CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-border/60 bg-gradient-to-br from-indigo-50/40 to-white">
      <CardHeader>
        <CardTitle className="text-sm">Engineering Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Equipment" value={snapshot.equipmentName} />
        <Stat label="Observations" value={String(snapshot.observationCount)} />
        <Stat label="Variables" value={String(snapshot.engineeringVariables.length)} />
        <Stat label="Status" value={snapshot.status} />
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
