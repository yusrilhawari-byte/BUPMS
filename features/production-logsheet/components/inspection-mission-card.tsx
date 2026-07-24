import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MissionStatusBadge } from "@/features/production-logsheet/components/mission-status-badge";
import type { InspectionMission } from "@/features/production-logsheet/types";

type InspectionMissionCardProps = {
  mission: InspectionMission;
  onResume?: () => void;
};

export function InspectionMissionCard({ mission, onResume }: InspectionMissionCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div>
          <CardTitle className="text-base">{mission.equipmentName}</CardTitle>
          <p className="text-xs text-muted-foreground">
            {mission.equipmentTag} · {mission.shiftLabel}
          </p>
        </div>
        <MissionStatusBadge status={mission.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
        <Field label="Plant" value={mission.plantName} />
        <Field label="Area" value={mission.areaName} />
        <Field label="Items" value={String(mission.progress.totalItems)} />
        <Field label="Est. Duration" value={`${mission.estimatedDurationMinutes} min`} />
        {onResume ? (
          <button
            type="button"
            onClick={onResume}
            className="col-span-full mt-1 text-left text-xs font-medium text-blue-600 hover:underline"
          >
            Resume mission →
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
