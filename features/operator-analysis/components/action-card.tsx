import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorActionItem } from "@/features/operator-analysis/types";

type ActionCardProps = {
  action: OperatorActionItem;
};

export function ActionCard({ action }: ActionCardProps) {
  return (
    <Card className="rounded-xl border-primary/20 bg-primary/5">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>{action.title}</span>
          <span className="text-xs font-normal uppercase text-primary">{action.urgency}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">{action.description}</CardContent>
    </Card>
  );
}
