import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { InspectionCheckpoint } from "@/features/production-logsheet/types/route";

type NextCheckpointCardProps = {
  checkpoint: InspectionCheckpoint | null;
};

export function NextCheckpointCard({ checkpoint }: NextCheckpointCardProps) {
  if (!checkpoint) {
    return (
      <Card className="rounded-xl border-border/60">
        <CardContent className="py-6 text-sm text-muted-foreground">
          Route complete — no next checkpoint.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Next Checkpoint</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm">
        <p className="font-medium">{checkpoint.equipmentName}</p>
        <p className="text-xs text-muted-foreground">
          ~{checkpoint.estimatedWalkingMinutes} min walk · ~
          {checkpoint.estimatedInspectionMinutes} min inspection
        </p>
        <p className="text-xs text-muted-foreground">
          {checkpoint.progress.totalItems} registry items
        </p>
      </CardContent>
    </Card>
  );
}
