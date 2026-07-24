"use client";

import { memo, useEffect, useState } from "react";

import type { SessionTimelineEvent } from "@/features/engineering-session/types";
import { getSessionTimelineFromAudit } from "@/features/platform-integration/application/session-timeline-integration";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

type SessionTimelineProps = {
  sessionId: string;
  fallbackEvents?: SessionTimelineEvent[];
};

function SessionTimelineInner({ sessionId, fallbackEvents = [] }: SessionTimelineProps) {
  const [events, setEvents] = useState<SessionTimelineEvent[]>(fallbackEvents);

  useEffect(() => {
    const auditEvents = getSessionTimelineFromAudit(sessionId);
    setEvents(auditEvents.length > 0 ? auditEvents : fallbackEvents);
  }, [sessionId, fallbackEvents]);

  const sorted = [...events].sort((a, b) =>
    b.timestamp.localeCompare(a.timestamp)
  );

  if (sorted.length === 0) {
    return <p className="text-sm text-muted-foreground">No timeline events.</p>;
  }

  return (
    <ol className="space-y-3">
      {sorted.map((event) => (
        <li
          key={event.id}
          className="relative border-l-2 border-primary/20 pl-4 pb-1"
        >
          <p className="text-sm font-medium">{event.label}</p>
          <p className="text-xs text-muted-foreground">
            {event.actor} · {formatTimestamp(event.timestamp)}
          </p>
          {event.detail ? (
            <p className="mt-1 text-xs text-muted-foreground">{event.detail}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export const SessionTimeline = memo(SessionTimelineInner);
