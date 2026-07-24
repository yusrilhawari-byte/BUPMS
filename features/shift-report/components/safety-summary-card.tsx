import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ShiftSafetySummary } from "@/features/shift-report/types";

type SafetySummaryCardProps = {
  safety: ShiftSafetySummary;
};

export function SafetySummaryCard({ safety }: SafetySummaryCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Safety Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2 text-sm sm:grid-cols-3 lg:grid-cols-5">
          <Metric label="Trips" value={safety.trips} />
          <Metric label="Interlocks" value={safety.interlocks} />
          <Metric label="Critical Alarms" value={safety.criticalAlarms} />
          <Metric label="High Alarms" value={safety.highAlarms} />
          <Metric label="Warnings" value={safety.warnings} />
        </div>
        {safety.abnormalEvents.length > 0 ? (
          <ul className="list-inside list-disc space-y-1 text-xs text-muted-foreground">
            {safety.abnormalEvents.map((event, i) => (
              <li key={i}>{event}</li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">No abnormal events recorded.</p>
        )}
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
