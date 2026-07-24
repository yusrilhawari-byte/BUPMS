import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorAlarmItem } from "@/features/operator-analysis/types";
import { cn } from "@/lib/utils";

type AlarmCardProps = {
  alarm: OperatorAlarmItem;
};

const SEVERITY_STYLES: Record<string, string> = {
  critical: "border-rose-300 bg-rose-50",
  high: "border-orange-300 bg-orange-50",
  medium: "border-amber-300 bg-amber-50",
  low: "border-slate-200 bg-slate-50",
};

export function AlarmCard({ alarm }: AlarmCardProps) {
  return (
    <Card className={cn("rounded-xl border", SEVERITY_STYLES[alarm.severity])}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>{alarm.title}</span>
          <span className="text-xs uppercase">{alarm.severity}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-xs">
        <p>{alarm.message}</p>
        <p className="mt-1 text-muted-foreground">{alarm.source}</p>
      </CardContent>
    </Card>
  );
}
