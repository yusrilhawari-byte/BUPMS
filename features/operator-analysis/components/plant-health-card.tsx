import { Card, CardContent } from "@/components/ui/card";
import { HEALTH_LEVEL_BG } from "@/features/operator-analysis/constants";
import type { OperatorAnalysisReport } from "@/features/operator-analysis/types";
import { cn } from "@/lib/utils";

type PlantHealthCardProps = {
  health: OperatorAnalysisReport["plantHealth"];
  className?: string;
};

export function PlantHealthCard({ health, className }: PlantHealthCardProps) {
  return (
    <Card className={cn("overflow-hidden rounded-2xl border-2", HEALTH_LEVEL_BG[health.level], className)}>
      <CardContent className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">Plant Health</p>
          <p className="text-3xl font-bold">{health.label}</p>
          <p className="mt-1 text-sm opacity-90">{health.headline}</p>
        </div>
        <div className="text-right">
          <p className="text-5xl font-bold tabular-nums">{Math.round(health.score)}</p>
          <p className="text-xs uppercase tracking-wide opacity-70">Health Score</p>
        </div>
      </CardContent>
    </Card>
  );
}
