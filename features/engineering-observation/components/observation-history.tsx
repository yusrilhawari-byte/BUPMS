import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EVIDENCE_TYPE_LABELS } from "@/features/engineering-observation/constants";
import type { ObservationEvidence } from "@/features/engineering-observation/types";

type ObservationHistoryProps = {
  observations: Array<{
    id: string;
    variableCode: string;
    variableName: string;
    displayValue: string;
    status: string;
    observedAt: string;
  }>;
};

export function ObservationHistory({ observations }: ObservationHistoryProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Observation History</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="divide-y text-sm">
          {observations.map((obs) => (
            <li key={obs.id} className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">{obs.variableName}</p>
                <p className="text-xs text-muted-foreground">{obs.variableCode}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{obs.displayValue}</p>
                <p className="text-xs capitalize text-muted-foreground">{obs.status}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

type EvidenceListProps = {
  evidence: ObservationEvidence[];
};

export function EvidenceList({ evidence }: EvidenceListProps) {
  if (evidence.length === 0) return null;

  return (
    <div className="space-y-1 text-xs">
      {evidence.map((item, index) => (
        <div key={`${item.type}-${index}`} className="rounded bg-muted/50 px-2 py-1">
          <span className="font-medium">{EVIDENCE_TYPE_LABELS[item.type]}: </span>
          {item.comment ?? item.manualReading ?? item.laboratoryResult ?? item.photoUrl ?? "—"}
        </div>
      ))}
    </div>
  );
}
