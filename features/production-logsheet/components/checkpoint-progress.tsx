import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MissionProgress } from "@/features/production-logsheet/types";

type CheckpointProgressProps = {
  progress: MissionProgress;
  label?: string;
};

export function CheckpointProgressBar({ progress, label = "Checkpoint Progress" }: CheckpointProgressProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-blue-500 transition-all"
            style={{ width: `${progress.progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {progress.completed}/{progress.totalItems} items · ~{progress.estimatedRemainingMinutes} min
          remaining
        </p>
      </CardContent>
    </Card>
  );
}
