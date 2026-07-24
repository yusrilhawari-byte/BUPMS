import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ObservationStatusBadge } from "@/features/engineering-observation/components/observation-status-badge";
import type { EngineeringObservation } from "@/features/engineering-observation/types";

type ObservationCardProps = {
  observation: EngineeringObservation;
};

export function ObservationCard({ observation }: ObservationCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-sm">{observation.variableName}</CardTitle>
          <p className="font-mono text-xs text-muted-foreground">{observation.variableCode}</p>
        </div>
        <ObservationStatusBadge status={observation.status} />
      </CardHeader>
      <CardContent className="grid gap-2 text-xs sm:grid-cols-2">
        <Field label="Value" value={observation.displayValue} />
        <Field label="Observed By" value={observation.observedByName} />
        <Field label="Method" value={observation.collectionMethod} />
        <Field label="Sampling" value={observation.samplingStrategy} />
        <Field
          label="Validation"
          value={
            observation.validationResult.alarmTriggered
              ? "Alarm"
              : observation.validationResult.warningTriggered
                ? "Warning"
                : "OK"
          }
        />
        <Field
          label="Observed At"
          value={new Date(observation.observedAt).toLocaleString()}
        />
        {observation.comment ? <Field label="Comment" value={observation.comment} /> : null}
      </CardContent>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
