"use client";

import { memo, useEffect, useState } from "react";

import { loadRecentActivity } from "@/features/engineering-session/application/load-history";
import type { RecentActivityItem } from "@/features/engineering-session/types";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

function SessionActivityFeedInner() {
  const [activity, setActivity] = useState<RecentActivityItem[]>([]);

  useEffect(() => {
    setActivity(loadRecentActivity(8));
  }, []);

  if (activity.length === 0) {
    return <p className="text-sm text-muted-foreground">No recent activity.</p>;
  }

  return (
    <ul className="space-y-3">
      {activity.map((item) => (
        <li
          key={`${item.sessionId}-${item.timestamp}-${item.event}`}
          className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2"
        >
          <p className="text-sm font-medium">{item.event}</p>
          <p className="text-xs text-muted-foreground">
            {item.boiler} · {item.actor} · {formatTimestamp(item.timestamp)}
          </p>
        </li>
      ))}
    </ul>
  );
}

export const SessionActivityFeed = memo(SessionActivityFeedInner);
