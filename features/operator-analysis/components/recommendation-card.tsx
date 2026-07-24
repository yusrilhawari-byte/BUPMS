import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { OperatorRecommendationItem } from "@/features/operator-analysis/types";

type RecommendationCardProps = {
  recommendation: OperatorRecommendationItem;
};

const PRIORITY_COLORS: Record<string, string> = {
  CRITICAL: "bg-rose-100 text-rose-800",
  HIGH: "bg-orange-100 text-orange-800",
  MEDIUM: "bg-amber-100 text-amber-800",
  LOW: "bg-slate-100 text-slate-700",
};

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <CardTitle className="text-sm leading-snug">{recommendation.title}</CardTitle>
        <Badge variant="outline" className={PRIORITY_COLORS[recommendation.priority]}>
          {recommendation.priority}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-2 text-xs">
        <p className="text-muted-foreground">{recommendation.description}</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded bg-muted px-2 py-0.5">{recommendation.category}</span>
          <span className="text-muted-foreground">Impact: {recommendation.impact}</span>
        </div>
        <p className="font-medium text-foreground">→ {recommendation.action}</p>
      </CardContent>
    </Card>
  );
}
