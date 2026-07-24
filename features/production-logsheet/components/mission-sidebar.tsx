import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MissionStatusBadge } from "@/features/production-logsheet/components/mission-status-badge";
import type { InspectionMission, LogsheetRuntimeContext } from "@/features/production-logsheet/types";

type MissionSidebarProps = {
  mission: InspectionMission | null;
  runtime: LogsheetRuntimeContext;
};

export function MissionSidebar({ mission, runtime }: MissionSidebarProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Runtime</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        <RuntimeField label="Current Shift" value={runtime.currentShiftLabel} />
        <RuntimeField
          label="Current Time"
          value={new Date(runtime.currentTime).toLocaleString()}
        />
        <RuntimeField label="Current User" value={runtime.currentUserName ?? "—"} />
        <RuntimeField label="Equipment" value={mission?.equipmentName ?? "—"} />
        <RuntimeField label="Mission ID" value={mission?.id ?? runtime.currentMissionId ?? "—"} />
        <RuntimeField label="Route ID" value={runtime.currentRouteId ?? "—"} />
        <RuntimeField label="Checkpoint ID" value={runtime.currentCheckpointId ?? "—"} />
        {mission ? (
          <div className="pt-1">
            <MissionStatusBadge status={mission.status} />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function RuntimeField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="break-all font-medium">{value}</p>
    </div>
  );
}
