import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_COLORS } from "@/features/executive-dashboard/constants";
import type { ExecutiveScorecard } from "@/features/executive-dashboard/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ScorecardWidgetProps = {
  scorecards: ExecutiveScorecard[];
};

export function ScorecardWidget({ scorecards }: ScorecardWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Executive Scorecards</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {scorecards.map((card) => (
          <div key={card.id} className="rounded-lg border border-border/40 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium">{card.title}</p>
              <Badge variant="outline" className={cn("text-[10px]", STATUS_COLORS[card.status])}>
                {card.score}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{card.detail}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
