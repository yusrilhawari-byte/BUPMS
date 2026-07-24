import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SystemValidationReport } from "@/features/system-validation/types";

type ValidationScoreCardProps = {
  report: SystemValidationReport;
};

export function ValidationScoreCard({ report }: ValidationScoreCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Module Readiness Scores</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {report.moduleResults.map((mod) => (
          <div
            key={mod.moduleName}
            className="flex items-center justify-between rounded-lg border border-border/40 px-3 py-2 text-sm"
          >
            <span>{mod.moduleName}</span>
            <span className="font-semibold">{mod.score}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
