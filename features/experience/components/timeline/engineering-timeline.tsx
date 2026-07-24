"use client";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { SectionShell } from "@/features/experience/components/sections/section-shell";
import { productLabel } from "@/features/experience/constants/product-language";
import { useInvestigationContext } from "@/features/experience/context/investigation-context";
import type { TimelineEventView } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type EngineeringTimelineProps = {
  events: TimelineEventView[];
  className?: string;
};

export function EngineeringTimeline({ events, className }: EngineeringTimelineProps) {
  const investigation = useInvestigationContext();

  if (events.length === 0) return null;

  return (
    <SectionShell sectionId="timeline" title={productLabel("timeline")} collapsible>
      <ol className={cn("space-y-3", className)}>
        {events.map((event) => (
          <li key={event.id}>
            <button
              type="button"
              onClick={() => investigation.selectTimelineEvent(event.id)}
              className={cn(
                "flex w-full gap-4 rounded-lg border border-border/20 px-4 py-3 text-left transition-colors hover:bg-muted/10",
                investigation.timelineSelectionId === event.id && "border-border/50 bg-muted/20"
              )}
            >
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
                  <span className="rounded bg-muted/40 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                    {event.type}
                  </span>
                  <p className="text-sm font-medium">{event.label}</p>
                  <ExperienceStatusBadge status={event.status} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{event.detail}</p>
              </div>
            </button>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
