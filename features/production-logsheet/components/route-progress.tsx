import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RouteProgress } from "@/features/production-logsheet/types/route";

type RouteProgressBarProps = {
  progress: RouteProgress;
};

export function RouteProgressBar({ progress }: RouteProgressBarProps) {
  return (
    <Card className="rounded-xl border-border/60 bg-gradient-to-r from-slate-50 to-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Route Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-3 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${progress.progressPercent}%` }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
          <Stat label="Checkpoints" value={progress.totalCheckpoints} />
          <Stat label="Completed" value={progress.completed} />
          <Stat label="Remaining" value={progress.remaining} />
          <Stat label="Skipped" value={progress.skipped} />
          <Stat label="Overdue" value={progress.overdue} />
        </div>
        <p className="text-xs font-medium text-muted-foreground">
          {progress.progressPercent}% complete · ~{progress.estimatedRemainingMinutes} min estimated
          remaining
        </p>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium tabular-nums">{value}</p>
    </div>
  );
}
