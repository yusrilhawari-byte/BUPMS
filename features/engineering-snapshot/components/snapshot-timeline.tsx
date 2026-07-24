import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SnapshotStatusBadge } from "@/features/engineering-snapshot/components/snapshot-status-badge";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

type SnapshotTimelineProps = {
  snapshots: EngineeringSnapshot[];
};

export function SnapshotTimeline({ snapshots }: SnapshotTimelineProps) {
  const sorted = [...snapshots].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Snapshot Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {sorted.length === 0 ? (
          <p className="text-sm text-muted-foreground">No snapshots yet.</p>
        ) : (
          <ol className="relative space-y-4 border-l border-border pl-4">
            {sorted.map((snap) => (
              <li key={snap.id} className="text-sm">
                <span
                  className={`absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-background ${
                    snap.status === "committed"
                      ? "bg-emerald-500"
                      : snap.status === "building"
                        ? "bg-sky-400"
                        : "bg-slate-400"
                  }`}
                />
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{snap.equipmentName}</p>
                    <p className="text-xs text-muted-foreground">
                      {snap.observationCount} obs · {new Date(snap.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <SnapshotStatusBadge status={snap.status} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
