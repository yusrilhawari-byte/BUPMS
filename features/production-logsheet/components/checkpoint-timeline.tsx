import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckpointStatusBadge } from "@/features/production-logsheet/components/checkpoint-status-badge";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";

type CheckpointTimelineProps = {
  route: InspectionRoute;
  currentCheckpointId?: string;
};

export function CheckpointTimeline({ route, currentCheckpointId }: CheckpointTimelineProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Checkpoint Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-3 border-l border-border pl-4">
          {route.checkpoints.map((cp) => (
            <li key={cp.id} className="text-sm">
              <span
                className={`absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-background ${
                  cp.id === currentCheckpointId
                    ? "bg-blue-500"
                    : cp.status === "completed"
                      ? "bg-emerald-500"
                      : cp.status === "skipped"
                        ? "bg-amber-400"
                        : "bg-muted-foreground/40"
                }`}
              />
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-medium">
                    {cp.sequence}. {cp.equipmentName}
                  </p>
                  <p className="text-xs text-muted-foreground">{cp.groupLabel}</p>
                </div>
                <CheckpointStatusBadge status={cp.status} />
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
