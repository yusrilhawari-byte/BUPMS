import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APPROVAL_STATUS_LABELS } from "@/features/engineering-approval/constants";
import type { AuditTrailEntry } from "@/features/engineering-approval/types";

type AuditTrailCardProps = {
  entries: AuditTrailEntry[];
};

export function AuditTrailCard({ entries }: AuditTrailCardProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Audit Trail</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground">No audit entries recorded.</p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-lg border border-border/40 px-3 py-2 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{entry.action}</span>
                <span className="text-muted-foreground">
                  {new Date(entry.timestamp).toLocaleString()}
                </span>
              </div>
              <p>
                {entry.userName} ({entry.role}) · {APPROVAL_STATUS_LABELS[entry.previousStatus]} →{" "}
                {APPROVAL_STATUS_LABELS[entry.currentStatus]}
              </p>
              {entry.comment ? (
                <p className="mt-1 text-muted-foreground">{entry.comment}</p>
              ) : null}
              {entry.sessionId ? (
                <p className="mt-1 text-muted-foreground">Session: {entry.sessionId}</p>
              ) : null}
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
