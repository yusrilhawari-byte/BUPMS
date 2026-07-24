import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ObservationSession } from "@/features/engineering-observation/types";

type ObservationSessionSummaryProps = {
  session: ObservationSession | null;
};

export function ObservationSessionSummary({ session }: ObservationSessionSummaryProps) {
  if (!session) {
    return (
      <Card className="rounded-xl border-border/60">
        <CardContent className="py-6 text-sm text-muted-foreground">
          No active observation session.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-border/60 bg-gradient-to-br from-emerald-50/50 to-white">
      <CardHeader>
        <CardTitle className="text-sm">Observation Session</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Observations" value={session.observationCount} />
        <Stat label="Valid" value={session.validCount} />
        <Stat label="Warnings" value={session.warningCount} />
        <Stat label="Alarms" value={session.alarmCount} />
        <div className="col-span-full text-xs text-muted-foreground">
          Operator: {session.operatorName} · {session.shiftLabel}
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-medium tabular-nums">{value}</p>
    </div>
  );
}
