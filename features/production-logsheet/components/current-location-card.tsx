import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckpointStatusBadge } from "@/features/production-logsheet/components/checkpoint-status-badge";
import type { InspectionCheckpoint } from "@/features/production-logsheet/types/route";

type CurrentLocationCardProps = {
  checkpoint: InspectionCheckpoint | null;
};

export function CurrentLocationCard({ checkpoint }: CurrentLocationCardProps) {
  if (!checkpoint) {
    return (
      <Card className="rounded-xl border-border/60">
        <CardContent className="py-6 text-sm text-muted-foreground">No active checkpoint.</CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-blue-200 bg-blue-50/50 ring-1 ring-blue-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-blue-900">Current Location</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-lg font-medium text-blue-950">{checkpoint.equipmentName}</p>
        <p className="text-sm text-blue-800">
          {checkpoint.equipmentTag} · {checkpoint.areaName}
        </p>
        <p className="text-xs text-blue-700">
          Checkpoint {checkpoint.sequence} · {checkpoint.groupLabel}
        </p>
        <CheckpointStatusBadge status={checkpoint.status} />
      </CardContent>
    </Card>
  );
}
