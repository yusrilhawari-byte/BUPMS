import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PIPELINE_STAGES } from "@/features/engineering-execution/constants";
import type { PipelineStageRun } from "@/features/engineering-execution/types";
import { cn } from "@/lib/utils";

type PipelineTimelineProps = {
  stageRuns: PipelineStageRun[];
};

const STAGE_STATUS_COLORS: Record<PipelineStageRun["status"], string> = {
  pending: "bg-slate-200",
  running: "bg-blue-500 animate-pulse",
  completed: "bg-emerald-500",
  skipped: "bg-amber-400",
  failed: "bg-rose-500",
};

export function PipelineTimeline({ stageRuns }: PipelineTimelineProps) {
  const runsById = new Map(stageRuns.map((run) => [run.stageId, run]));

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Pipeline Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-0 border-l border-border/60 pl-4">
          {PIPELINE_STAGES.map((stage, index) => {
            const run = runsById.get(stage.id);
            const status = run?.status ?? "pending";

            return (
              <li key={stage.id} className="relative pb-4 last:pb-0">
                <span
                  className={cn(
                    "absolute -left-[1.35rem] top-1 h-2.5 w-2.5 rounded-full ring-2 ring-background",
                    STAGE_STATUS_COLORS[status]
                  )}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-medium">{stage.label}</p>
                  <span className="text-xs capitalize text-muted-foreground">{status}</span>
                </div>
                {run?.durationMs ? (
                  <p className="text-xs text-muted-foreground">{run.durationMs} ms</p>
                ) : null}
                {run?.message ? (
                  <p className="text-xs text-muted-foreground">{run.message}</p>
                ) : null}
                {index < PIPELINE_STAGES.length - 1 ? (
                  <div className="mt-2 h-px w-full bg-border/40" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
