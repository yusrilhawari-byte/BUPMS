"use client";

import { Button } from "@/components/ui/button";
import { HealthBadge } from "@/components/ui/health-badge";
import type { TimelineEventView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

type TimelineWidgetProps = {
  events: TimelineEventView[];
  onView?: () => void;
};

export function TimelineWidget({ events, onView }: TimelineWidgetProps) {
  const latest = events[events.length - 1];
  const hasWarning = events.some((e) => e.status === "warning" || e.status === "critical");

  return (
    <article className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">Health Timeline</h3>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{events.length}</p>
      <div className="mt-2">
        <HealthBadge status={hasWarning ? "warning" : "healthy"} label="7-Day Trend" />
      </div>
      <div className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
        {latest ? (
          <>
            <p className="line-clamp-1">{latest.label}</p>
            <p className="line-clamp-1">{formatTimestamp(latest.timestamp)}</p>
          </>
        ) : (
          <p className="line-clamp-1">No timeline events available</p>
        )}
      </div>
      <ul className="mt-2 space-y-1 border-t border-border/50 pt-2 text-xs text-muted-foreground">
        {events.slice(-3).map((event) => (
          <li key={event.id} className="line-clamp-1">
            {formatTimestamp(event.timestamp)} — {event.label}
          </li>
        ))}
      </ul>
      <Button variant="outline" size="sm" className="mt-4 w-full" onClick={onView}>
        View Timeline
      </Button>
    </article>
  );
}
