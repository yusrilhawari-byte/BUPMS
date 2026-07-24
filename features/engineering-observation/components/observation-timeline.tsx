import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ObservationStatusBadge } from "@/features/engineering-observation/components/observation-status-badge";
import type { EngineeringObservation } from "@/features/engineering-observation/types";

type ObservationTimelineProps = {
  observations: EngineeringObservation[];
};

export function ObservationTimeline({ observations }: ObservationTimelineProps) {
  const sorted = [...observations].sort(
    (a, b) => new Date(a.observedAt).getTime() - new Date(b.observedAt).getTime()
  );

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Observation Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {sorted.length === 0 ? (
          <p className="text-sm text-muted-foreground">No observations recorded.</p>
        ) : (
          <ol className="relative space-y-4 border-l border-border pl-4">
            {sorted.map((obs) => (
              <li key={obs.id} className="text-sm">
                <span
                  className={`absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-background ${
                    obs.status === "committed"
                      ? "bg-emerald-500"
                      : obs.status === "rejected"
                        ? "bg-rose-500"
                        : "bg-slate-400"
                  }`}
                />
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{obs.variableName}</p>
                    <p className="text-xs text-muted-foreground">
                      {obs.displayValue} · {new Date(obs.observedAt).toLocaleTimeString()}
                    </p>
                  </div>
                  <ObservationStatusBadge status={obs.status} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
