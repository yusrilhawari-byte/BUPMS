import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_COLORS } from "@/features/executive-dashboard/constants";
import type { ExecutiveTimelineEntry } from "@/features/executive-dashboard/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TimelineWidgetProps = {
  entries: ExecutiveTimelineEntry[];
};

export function TimelineWidget({ entries }: TimelineWidgetProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Executive Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground">No executive events recorded.</p>
        ) : (
          <ol className="relative space-y-3 border-l border-border pl-4">
            {entries.slice(0, 10).map((entry) => (
              <li key={entry.id} className="relative text-sm">
                <span className="absolute -left-[1.35rem] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{entry.label}</span>
                  <Badge variant="outline" className={cn("text-[10px]", STATUS_COLORS[entry.status])}>
                    {entry.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(entry.timestamp).toLocaleString()} · {entry.detail}
                </p>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
