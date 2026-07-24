import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";

type RiskWidgetProps = {
  risks: ExecutiveDashboardReport["risks"];
};

export function RiskWidget({ risks }: RiskWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Critical Engineering Risks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {risks.length === 0 ? (
          <p className="text-sm text-emerald-700">No critical enterprise risks identified.</p>
        ) : (
          risks.slice(0, 5).map((risk) => (
            <div key={risk.id} className="rounded-lg border border-rose-200 bg-rose-50/40 px-3 py-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{risk.title}</p>
                <span className="text-xs text-rose-700">{risk.severity}</span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
