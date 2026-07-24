import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorRecommendationItem } from "@/features/operator-analysis/types";

type RecommendationWidgetProps = {
  recommendations: OperatorRecommendationItem[];
};

export function RecommendationWidget({ recommendations }: RecommendationWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Top Recommendations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {recommendations.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recommendations.</p>
        ) : (
          recommendations.slice(0, 5).map((rec) => (
            <div key={rec.id} className="rounded-lg border border-border/40 px-3 py-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">{rec.title}</span>
                <span className="text-xs text-muted-foreground">{rec.priority}</span>
              </div>
              <p className="text-xs text-muted-foreground">{rec.description}</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
