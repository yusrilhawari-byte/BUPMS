import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

type InvestmentWidgetProps = {
  priorities: ExecutiveDashboardReport["investmentPriorities"];
};

export function InvestmentWidget({ priorities }: InvestmentWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Investment Priorities</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {priorities.length === 0 ? (
          <p className="text-sm text-muted-foreground">No investment priorities available.</p>
        ) : (
          priorities.slice(0, 5).map((item) => (
            <div key={item.id} className="rounded-lg border border-border/40 px-3 py-2 text-sm">
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-muted-foreground">
                Score {item.priorityScore} · ROI {item.roi}%
              </p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
