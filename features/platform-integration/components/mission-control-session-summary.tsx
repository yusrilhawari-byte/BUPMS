"use client";

import { memo, useEffect, useState } from "react";

import { SessionStatusBadge } from "@/features/engineering-session";
import type { SessionWorkflowSummary } from "@/features/platform-integration/services/session-workflow-summary.service";
import { getSessionWorkflowSummary } from "@/features/platform-integration/services/session-workflow-summary.service";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

type MissionControlSessionSummaryProps = {
  refreshKey?: number;
};

function MissionControlSessionSummaryInner({ refreshKey = 0 }: MissionControlSessionSummaryProps) {
  const [summary, setSummary] = useState<SessionWorkflowSummary | null>(null);

  useEffect(() => {
    setSummary(getSessionWorkflowSummary());
  }, [refreshKey]);

  if (!summary) {
    return null;
  }

  const counts = [
    { label: "Draft", value: summary.draft },
    { label: "Submitted", value: summary.submitted },
    { label: "Approved", value: summary.approved },
    { label: "Rejected", value: summary.rejected },
    { label: "Closed", value: summary.closed },
  ];

  return (
    <section className="rounded-xl border border-border/70 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Engineering Session Workflow</h2>
        <p className="text-sm text-muted-foreground">
          Live session status from Engineering Session repository.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        {counts.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border/70 bg-muted/10 px-3 py-3 text-center"
          >
            <p className="text-2xl font-semibold">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      {summary.recentSessions.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {summary.recentSessions.map((session) => (
            <li
              key={session.id}
              className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-sm"
            >
              <div>
                <p className="font-medium">{session.boiler}</p>
                <p className="text-xs text-muted-foreground">
                  {session.operator} · {formatTimestamp(session.updatedAt)}
                </p>
              </div>
              <SessionStatusBadge
                status={session.status === "rejected" ? "draft" : session.status}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export const MissionControlSessionSummary = memo(MissionControlSessionSummaryInner);
