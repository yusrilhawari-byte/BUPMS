"use client";

import { Button } from "@/components/ui/button";
import { HealthBadge } from "@/components/ui/health-badge";
import type { WidgetCardView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";
import { cn } from "@/lib/utils";

type WidgetCardProps = {
  data: WidgetCardView;
  onAction?: () => void;
  className?: string;
};

/** Standard Mission Control widget layout: Title → Big Number → Badge → Insight → Action. */
export function WidgetCard({ data, onAction, className }: WidgetCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm",
        className
      )}
    >
      <h3 className="text-sm font-medium text-muted-foreground">{data.title}</h3>

      <p className="mt-2 text-3xl font-semibold tracking-tight">{data.bigNumber}</p>

      <div className="mt-2">
        <HealthBadge status={data.status} label={data.badgeLabel} />
      </div>

      <div className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
        <p className="line-clamp-1">{data.insight.line1}</p>
        {data.insight.line2 ? <p className="line-clamp-1">{data.insight.line2}</p> : null}
      </div>

      <Button variant="outline" size="sm" className="mt-4 w-full" onClick={onAction}>
        {data.actionLabel}
      </Button>
    </article>
  );
}
