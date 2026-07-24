import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isPipelineEligibleSnapshot } from "@/features/engineering-snapshot/utils";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

type PipelineStatusCardProps = {
  snapshot: EngineeringSnapshot | null;
  pipelineCount: number;
};

export function PipelineStatusCard({ snapshot, pipelineCount }: PipelineStatusCardProps) {
  const eligible = snapshot ? isPipelineEligibleSnapshot(snapshot) : false;

  return (
    <Card
      className={`rounded-xl border-border/60 ${eligible ? "ring-1 ring-emerald-200 bg-emerald-50/30" : ""}`}
    >
      <CardHeader>
        <CardTitle className="text-sm">Pipeline Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          Contract: Engineering Pipeline consumes{" "}
          <span className="font-medium">EngineeringSnapshot</span> only — never individual
          observations.
        </p>
        <p>
          Current snapshot:{" "}
          <span className={eligible ? "font-medium text-emerald-700" : "text-muted-foreground"}>
            {eligible ? "Pipeline eligible (committed)" : snapshot?.status ?? "—"}
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          Total committed snapshots ready for engines: {pipelineCount}
        </p>
      </CardContent>
    </Card>
  );
}
