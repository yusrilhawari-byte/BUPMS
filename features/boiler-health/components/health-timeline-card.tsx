import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import type { WorkspaceTimelineSummary } from "@/features/engineering-health/history/map-to-workspace";
import { cn } from "@/lib/utils";

type HealthTimelineCardProps = {
  timeline: WorkspaceTimelineSummary;
};

export function HealthTimelineCard({ timeline }: HealthTimelineCardProps) {
  return (
    <SectionCard
      title="Health Timeline"
      description="Historical health score, trend, and engineering forecast."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-border/70 bg-muted/20 px-3 py-1 text-sm font-medium">
            Trend: {timeline.trendDirection} {timeline.trendArrow}
          </span>
          <span className="rounded-full border border-border/70 bg-muted/20 px-3 py-1 text-sm font-medium">
            Forecast: {timeline.forecastStatus}
          </span>
          {timeline.anomalyCount > 0 ? (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-medium text-amber-800">
              {timeline.anomalyCount} anomal{timeline.anomalyCount === 1 ? "y" : "ies"}
            </span>
          ) : null}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {timeline.headline}
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border/70 bg-muted/10 px-4 py-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              7-Day Forecast
            </p>
            <p className="mt-1 text-2xl font-semibold">
              {timeline.forecast7DayScore}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                /100
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Confidence {timeline.forecastConfidence}%
            </p>
          </div>
          <div className="rounded-lg border border-border/70 bg-muted/10 px-4 py-3 sm:col-span-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Trend Interpretation
            </p>
            <p className="mt-1 text-sm leading-relaxed">
              {timeline.trendInterpretation}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Historical Timeline
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {timeline.timelinePoints.map((point) => (
              <div
                key={point.label}
                className="min-w-[88px] rounded-lg border border-border/70 bg-white px-3 py-2 text-center shadow-sm"
              >
                <p className="text-[10px] text-muted-foreground">{point.label}</p>
                <p className="mt-1 text-lg font-semibold">{point.score}</p>
                <HealthBadge status={point.status} className="mt-1 scale-90" />
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "rounded-lg border px-4 py-3 text-sm",
            timeline.anomalyCount > 0
              ? "border-amber-200 bg-amber-50/50"
              : "border-border/70 bg-muted/10"
          )}
        >
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Anomaly Summary
          </p>
          <p className="mt-1 leading-relaxed">{timeline.anomalySummary}</p>
        </div>
      </div>
    </SectionCard>
  );
}
