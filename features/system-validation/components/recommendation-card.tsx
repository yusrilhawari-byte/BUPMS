import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SystemValidationReport } from "@/features/system-validation/types";

type RecommendationCardProps = {
  report: SystemValidationReport;
};

export function RecommendationCard({ report }: RecommendationCardProps) {
  if (report.recommendations.length === 0) return null;

  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Recommendations</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
          {report.recommendations.map((rec) => (
            <li key={rec}>{rec}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
