import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ApprovalHistoryEntry } from "@/features/engineering-approval/types";

type ApprovalTimelineProps = {
  entries: ApprovalHistoryEntry[];
};

export function ApprovalTimeline({ entries }: ApprovalTimelineProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Approval Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-4 border-l border-border pl-4">
          {entries.map((entry) => (
            <li key={entry.id} className="relative">
              <span className="absolute -left-[1.35rem] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
              <p className="text-sm font-medium">{entry.stage}</p>
              <p className="text-xs text-muted-foreground">
                {entry.actor} · {entry.role} · {new Date(entry.timestamp).toLocaleString()}
              </p>
              <p className="text-sm">{entry.action}</p>
              {entry.comment ? (
                <p className="mt-1 text-xs text-muted-foreground">{entry.comment}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
