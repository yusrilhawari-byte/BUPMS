import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckpointStatusBadge } from "@/features/production-logsheet/components/checkpoint-status-badge";
import type { InspectionRoute } from "@/features/production-logsheet/types/route";

type InspectionRouteCardProps = {
  route: InspectionRoute;
  onStart?: () => void;
  onResume?: () => void;
};

export function InspectionRouteCard({ route, onStart, onResume }: InspectionRouteCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="text-base">Boiler House Route</CardTitle>
          <p className="text-xs text-muted-foreground">
            {route.areaName} · {route.shiftLabel} · {route.checkpointCount} checkpoints
          </p>
        </div>
        <CheckpointStatusBadge status={route.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
        <Field label="Plant" value={route.plantName} />
        <Field label="Est. Duration" value={`${route.estimatedDurationMinutes} min`} />
        <Field label="Progress" value={`${route.progress.progressPercent}%`} />
        <Field label="Description" value={route.description} />
        {onStart ? (
          <button
            type="button"
            onClick={onStart}
            className="col-span-full text-left text-xs font-medium text-blue-600 hover:underline"
          >
            Start route →
          </button>
        ) : null}
        {onResume ? (
          <button
            type="button"
            onClick={onResume}
            className="col-span-full text-left text-xs font-medium text-blue-600 hover:underline"
          >
            Resume route →
          </button>
        ) : null}
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
