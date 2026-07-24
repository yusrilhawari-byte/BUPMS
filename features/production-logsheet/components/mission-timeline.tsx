import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { InspectionMission } from "@/features/production-logsheet/types";

type MissionTimelineProps = {
  mission: InspectionMission;
};

export function MissionTimeline({ mission }: MissionTimelineProps) {
  const events = [
    { label: "Created", at: mission.createdAt, by: mission.createdByName },
    mission.startedAt ? { label: "Started", at: mission.startedAt, by: mission.createdByName } : null,
    mission.pausedAt ? { label: "Paused", at: mission.pausedAt, by: mission.createdByName } : null,
    mission.completedAt ? { label: "Completed", at: mission.completedAt, by: mission.createdByName } : null,
  ].filter(Boolean) as { label: string; at: string; by: string }[];

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Mission Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-4 border-l border-border pl-4">
          {events.map((event) => (
            <li key={`${event.label}-${event.at}`} className="text-sm">
              <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-background bg-blue-500" />
              <p className="font-medium">{event.label}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(event.at).toLocaleString()} · {event.by}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
