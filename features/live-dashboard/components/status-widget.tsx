import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_COLORS } from "@/features/live-dashboard/constants";
import type { DashboardWidget } from "@/features/live-dashboard/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusWidgetProps = {
  widget: DashboardWidget;
};

export function StatusWidget({ widget }: StatusWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-1">
        <CardTitle className="text-xs font-medium text-muted-foreground">{widget.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm font-semibold">{widget.value}</p>
        <Badge variant="outline" className={cn("text-[10px]", STATUS_COLORS[widget.status])}>
          {widget.status}
        </Badge>
      </CardContent>
    </Card>
  );
}
