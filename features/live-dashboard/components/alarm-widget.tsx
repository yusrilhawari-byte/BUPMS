import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { OperatorAlarmItem } from "@/features/operator-analysis/types";

type AlarmWidgetProps = {
  alarms: OperatorAlarmItem[];
  warnings: string[];
};

export function AlarmWidget({ alarms, warnings }: AlarmWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Critical Alarms & Warnings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {alarms.length === 0 && warnings.length === 0 ? (
          <p className="text-sm text-emerald-700">No active alarms or warnings.</p>
        ) : (
          <>
            {alarms.slice(0, 5).map((alarm) => (
              <div
                key={alarm.id}
                className="rounded-lg border border-rose-200 bg-rose-50/50 px-3 py-2 text-sm"
              >
                <p className="font-medium">{alarm.title}</p>
                <p className="text-xs text-muted-foreground">{alarm.message}</p>
              </div>
            ))}
            {warnings.slice(0, 3).map((warning) => (
              <div
                key={warning}
                className="rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-2 text-xs"
              >
                {warning}
              </div>
            ))}
          </>
        )}
      </CardContent>
    </Card>
  );
}
