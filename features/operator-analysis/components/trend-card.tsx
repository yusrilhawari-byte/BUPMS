import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorTrendItem } from "@/features/operator-analysis/types";

type TrendCardProps = {
  trend: OperatorTrendItem;
};

const ARROW = { up: "↑", down: "↓", stable: "→" } as const;

export function TrendCard({ trend }: TrendCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{trend.label}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <p className="text-lg font-semibold">{trend.value}</p>
        <span className="text-xl text-muted-foreground">{ARROW[trend.direction]}</span>
      </CardContent>
    </Card>
  );
}
