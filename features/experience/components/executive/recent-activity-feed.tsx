"use client";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { SectionShell } from "@/features/experience/components/sections/section-shell";
import { productLabel } from "@/features/experience/constants/product-language";
import type { PlantActivityView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type RecentActivityFeedProps = {
  activity: PlantActivityView[];
  className?: string;
};

const CATEGORY_LABELS: Record<NonNullable<PlantActivityView["category"]>, string> = {
  mission: "Mission",
  execution: "Execution",
  recommendation: "Recommendation",
  logsheet: "Logsheet",
  equipment: "Equipment",
  validation: "System Check",
  alarm: "Operational Alert",
  operator: "Operator Action",
};

export function RecentActivityFeed({ activity, className }: RecentActivityFeedProps) {
  const rows = activity.slice(0, 10);
  if (rows.length === 0) return null;

  return (
    <SectionShell sectionId="activity" title={productLabel("activity")} collapsible>
      <ol className={cn("space-y-4", className)}>
        {rows.map((event) => (
          <li key={event.id} className="flex gap-4 border-b border-border/20 pb-4 last:border-0 last:pb-0">
            <time className="w-28 shrink-0 text-xs tabular-nums text-muted-foreground">
              {new Date(event.timestamp).toLocaleString(undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </time>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {event.category ? (
                  <span className="rounded bg-muted/40 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                    {CATEGORY_LABELS[event.category]}
                  </span>
                ) : null}
                <p className="text-sm font-medium text-foreground">{event.label}</p>
                <ExperienceStatusBadge status={event.status} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{event.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
