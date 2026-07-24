import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { InspectionMission } from "@/features/production-logsheet/types";

type MissionSummaryProps = {
  mission: InspectionMission;
};

export function MissionSummary({ mission }: MissionSummaryProps) {
  return (
    <Card className="rounded-xl border-border/60 bg-gradient-to-br from-slate-50 to-white">
      <CardHeader>
        <CardTitle className="text-sm">Mission Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <SummaryField label="Equipment" value={`${mission.equipmentName} (${mission.equipmentTag})`} />
        <SummaryField label="Shift" value={mission.shiftLabel} />
        <SummaryField label="Due Variables" value={String(mission.dueVariableIds.length)} />
        <SummaryField label="Est. Duration" value={`${mission.estimatedDurationMinutes} min`} />
        <SummaryField label="Plant" value={mission.plantName} />
        <SummaryField label="Area" value={mission.areaName} />
        <SummaryField label="Operator" value={mission.createdByName} />
        <SummaryField
          label="Registry Source"
          value="EVR + Collection Strategy"
        />
      </CardContent>
    </Card>
  );
}

function SummaryField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
