import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckpointStatusBadge } from "@/features/production-logsheet/components/checkpoint-status-badge";
import type { InspectionCheckpoint } from "@/features/production-logsheet/types/route";

type CheckpointCardProps = {
  checkpoint: InspectionCheckpoint;
  isCurrent?: boolean;
  onSelect?: () => void;
};

export function CheckpointCard({ checkpoint, isCurrent, onSelect }: CheckpointCardProps) {
  return (
    <Card
      className={`rounded-xl border-border/60 ${isCurrent ? "ring-2 ring-blue-400" : ""}`}
      onClick={onSelect}
      role={onSelect ? "button" : undefined}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <p className="text-xs text-muted-foreground">Checkpoint {checkpoint.sequence}</p>
          <CardTitle className="text-sm">{checkpoint.equipmentName}</CardTitle>
          <p className="font-mono text-xs text-muted-foreground">{checkpoint.equipmentTag}</p>
        </div>
        <CheckpointStatusBadge status={checkpoint.status} />
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2 text-xs">
        <Meta label="Area" value={checkpoint.areaName} />
        <Meta label="Items" value={String(checkpoint.progress.totalItems)} />
        <Meta label="Walk" value={`${checkpoint.estimatedWalkingMinutes} min`} />
        <Meta label="Inspect" value={`${checkpoint.estimatedInspectionMinutes} min`} />
      </CardContent>
    </Card>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
