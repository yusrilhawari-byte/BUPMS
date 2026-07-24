import { Card, CardContent } from "@/components/ui/card";
import { STATUS_COLORS } from "@/features/executive-dashboard/constants";
import { formatPercent } from "@/features/executive-dashboard/utils";
import type { ExecutiveDashboardReport } from "@/features/executive-dashboard/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ExecutiveHealthWidgetProps = {
  report: ExecutiveDashboardReport;
};

export function ExecutiveHealthWidget({ report }: ExecutiveHealthWidgetProps) {
  const items = [
    { label: "Enterprise Health", value: report.enterpriseHealth },
    { label: "Fleet Health", value: report.fleetHealth },
    { label: "Plant Health", value: report.plantHealth },
  ];

  return (
    <Card className="rounded-2xl border-border/60">
      <CardContent className="grid gap-4 p-6 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="text-4xl font-bold tabular-nums">{formatPercent(item.value)}</p>
            <Badge variant="outline" className={cn("mt-2", STATUS_COLORS[item.value >= 80 ? "green" : item.value >= 65 ? "yellow" : "orange"])}>
              {item.value >= 80 ? "Healthy" : item.value >= 65 ? "Attention" : "Review"}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
