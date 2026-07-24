import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExecutiveInsight } from "@/features/executive-dashboard/types";

type RecommendationWidgetProps = {
  insights: ExecutiveInsight[];
  recommendations: Array<{ id: string; title: string; priority: string; horizon: string }>;
};

export function RecommendationWidget({ insights, recommendations }: RecommendationWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Executive Insights & Recommendations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {insights.slice(0, 4).map((insight) => (
          <div key={insight.id} className="rounded-lg border border-border/40 px-3 py-2 text-sm">
            <p className="text-xs text-muted-foreground">{insight.category}</p>
            <p className="font-medium">{insight.title}</p>
            <p className="text-xs text-muted-foreground">{insight.description}</p>
          </div>
        ))}
        {recommendations.slice(0, 3).map((rec) => (
          <div key={rec.id} className="rounded-lg border border-amber-200 bg-amber-50/40 px-3 py-2 text-sm">
            <p className="font-medium">{rec.title}</p>
            <p className="text-xs text-muted-foreground">
              {rec.priority} · {rec.horizon}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
