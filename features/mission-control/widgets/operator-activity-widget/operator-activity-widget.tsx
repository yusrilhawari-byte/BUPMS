"use client";

import { Button } from "@/components/ui/button";
import { HealthBadge } from "@/components/ui/health-badge";
import type { OperatorActivityView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import { formatTimestamp } from "@/features/digital-logsheet/utils/field-utils";

type OperatorActivityWidgetProps = {
  activity: OperatorActivityView[];
  onView?: () => void;
};

export function OperatorActivityWidget({ activity, onView }: OperatorActivityWidgetProps) {
  const count = activity.length;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">Operator Activity</h3>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{count}</p>
      <div className="mt-2">
        <HealthBadge status={count > 0 ? "healthy" : "neutral"} label="Recent Events" />
      </div>
      <div className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
        {activity[0] ? (
          <>
            <p className="line-clamp-1">{activity[0].operator}: {activity[0].action}</p>
            {activity[1] ? (
              <p className="line-clamp-1">{activity[1].operator}: {activity[1].action}</p>
            ) : null}
          </>
        ) : (
          <p className="line-clamp-1">No recent operator activity</p>
        )}
      </div>
      {activity.length > 0 ? (
        <ul className="mt-2 space-y-1 border-t border-border/50 pt-2 text-xs text-muted-foreground">
          {activity.slice(0, 3).map((item) => (
            <li key={item.id} className="line-clamp-1">
              {formatTimestamp(item.timestamp)} — {item.action}
            </li>
          ))}
        </ul>
      ) : null}
      <Button variant="outline" size="sm" className="mt-4 w-full" onClick={onView}>
        View Activity
      </Button>
    </article>
  );
}
