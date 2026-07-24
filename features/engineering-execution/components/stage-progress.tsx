import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PIPELINE_STAGES } from "@/features/engineering-execution/constants";
import type { EngineeringExecution } from "@/features/engineering-execution/types";
import { cn } from "@/lib/utils";

type StageProgressProps = {
  execution: EngineeringExecution;
};

export function StageProgress({ execution }: StageProgressProps) {
  const total = PIPELINE_STAGES.length;
  const completed = execution.journal.stageRuns.filter(
    (run) => run.status === "completed" || run.status === "skipped"
  ).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const currentStage = PIPELINE_STAGES[execution.currentStageIndex];

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Stage Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span>
            {completed} / {total} stages
          </span>
          <span className="font-medium">{percent}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              execution.status === "failed" ? "bg-rose-500" : "bg-primary"
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
        {currentStage && execution.status === "running" ? (
          <p className="text-xs text-muted-foreground">
            Current: {currentStage.label}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
