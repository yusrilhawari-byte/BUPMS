import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_COLORS } from "@/features/executive-dashboard/constants";
import type { ExecutiveKPIWidget } from "@/features/executive-dashboard/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ExecutiveKPIWidgetProps = {
  kpis: ExecutiveKPIWidget[];
};

export function ExecutiveKPIWidgetGrid({ kpis }: ExecutiveKPIWidgetProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.id} className="rounded-xl border-border/60">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">{kpi.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-lg font-semibold">{kpi.value}</p>
            <Badge variant="outline" className={cn("text-[10px]", STATUS_COLORS[kpi.status])}>
              {kpi.status}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
