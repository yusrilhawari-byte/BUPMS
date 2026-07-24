import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MODULE_STATUS_COLORS } from "@/features/system-validation/constants";
import type { PipelineStageValidation } from "@/features/system-validation/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PipelineValidationCardProps = {
  stages: PipelineStageValidation[];
};

export function PipelineValidationCard({ stages }: PipelineValidationCardProps) {
  const completed = stages.filter((s) => s.success).length;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm">21-Stage Pipeline Validation</CardTitle>
        <span className="text-xs text-muted-foreground">
          {completed}/{stages.length} successful
        </span>
      </CardHeader>
      <CardContent className="grid gap-1 sm:grid-cols-2">
        {stages.map((stage) => (
          <div
            key={stage.stage}
            className="flex items-center justify-between rounded border border-border/30 px-2 py-1.5 text-xs"
          >
            <span>{stage.stage}</span>
            <Badge variant="outline" className={cn("text-[10px]", MODULE_STATUS_COLORS[stage.status])}>
              {stage.executed ? (stage.success ? "OK" : "FAIL") : "—"}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
