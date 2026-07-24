import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

type VariableCoverageProps = {
  snapshot: EngineeringSnapshot | null;
};

export function VariableCoverage({ snapshot }: VariableCoverageProps) {
  if (!snapshot) return null;

  const missing = snapshot.validationSummary.missingVariables;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader>
        <CardTitle className="text-sm">Variable Coverage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          Captured:{" "}
          <span className="font-medium">{snapshot.engineeringVariables.length}</span> variables
        </p>
        {missing.length > 0 ? (
          <div>
            <p className="text-xs text-rose-700">Missing required:</p>
            <ul className="mt-1 list-inside list-disc text-xs text-rose-600">
              {missing.map((code) => (
                <li key={code}>{code}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-xs text-emerald-700">All required variables captured.</p>
        )}
      </CardContent>
    </Card>
  );
}
