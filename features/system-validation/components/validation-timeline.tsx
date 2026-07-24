import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ValidationTimelineEntry } from "@/features/system-validation/types";

type ValidationTimelineProps = {
  entries: ValidationTimelineEntry[];
};

export function ValidationTimeline({ entries }: ValidationTimelineProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Validation Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-3 border-l border-border pl-4">
          {entries.map((entry) => (
            <li key={entry.id} className="relative text-sm">
              <span className="absolute -left-[1.35rem] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="font-medium">
                {entry.moduleName} — {entry.score}%
              </p>
              <p className="text-xs text-muted-foreground">{entry.message}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
