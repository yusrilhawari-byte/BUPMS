"use client";

import { memo, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { HealthBadge } from "@/components/ui/health-badge";
import { SessionStatusBadge } from "@/features/engineering-session";
import { getSessionWorkflowSummary } from "@/features/platform-integration/services/session-workflow-summary.service";
import type { SessionWorkflowSummary } from "@/features/platform-integration/services/session-workflow-summary.service";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

type EngineeringSessionWidgetProps = {
  refreshKey?: number;
  onView?: () => void;
};

function EngineeringSessionWidgetInner({ refreshKey = 0, onView }: EngineeringSessionWidgetProps) {
  const [summary, setSummary] = useState<SessionWorkflowSummary | null>(null);

  useEffect(() => {
    setSummary(getSessionWorkflowSummary());
  }, [refreshKey]);

  if (!summary) return null;

  const pending = summary.submitted + summary.draft;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">Engineering Sessions</h3>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{summary.total}</p>
      <div className="mt-2">
        <HealthBadge
          status={summary.submitted > 0 ? "warning" : "healthy"}
          label={pending > 0 ? `${pending} Pending` : "On Track"}
        />
      </div>
      <div className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
        <p className="line-clamp-1">
          {summary.approved} approved · {summary.closed} closed
        </p>
        {summary.recentSessions[0] ? (
          <p className="line-clamp-1">
            Latest: {summary.recentSessions[0].boiler} — {summary.recentSessions[0].status}
          </p>
        ) : null}
      </div>
      {summary.recentSessions.length > 0 ? (
        <ul className="mt-2 space-y-1 border-t border-border/50 pt-2">
          {summary.recentSessions.slice(0, 2).map((session) => (
            <li key={session.id} className="flex items-center justify-between text-xs">
              <span className="truncate text-muted-foreground">
                {session.boiler} · {formatTimestamp(session.updatedAt)}
              </span>
              <SessionStatusBadge
                status={session.status === "rejected" ? "draft" : session.status}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <Button variant="outline" size="sm" className="mt-4 w-full" onClick={onView}>
        View Sessions
      </Button>
    </article>
  );
}

export const EngineeringSessionWidget = memo(EngineeringSessionWidgetInner);
