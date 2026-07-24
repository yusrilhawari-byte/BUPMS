"use client";

import { memo, useMemo } from "react";

import { SectionCard } from "@/components/ui/section-card";
import { TrendChart } from "@/components/ui/mini-trend-chart";
import type { MissionControlPipelineResult } from "@/features/dashboard/data/mission-control-pipeline";
import { mapTimelineToEvidenceTrend } from "@/features/engineering-health/history";

type BoilerEvidencePanelProps = {
  pipeline: MissionControlPipelineResult;
};

function BoilerEvidencePanelInner({ pipeline }: BoilerEvidencePanelProps) {
  const trendData = useMemo(
    () => mapTimelineToEvidenceTrend(pipeline.timeline),
    [pipeline.timeline]
  );

  return (
    <SectionCard
      title="Evidence Panel"
      description="Timeline, forecast, correlation, signals, and supporting calculations."
      className="mb-6"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <TrendChart series={trendData.series} title="Timeline graph" />
        <div className="space-y-4">
          <EvidenceBlock
            title="Forecast"
            content={pipeline.timeline.forecast.interpretation}
          />
          <EvidenceBlock
            title="Trend"
            content={pipeline.timeline.trend.interpretation}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <EvidenceBlock
          title="Correlation"
          content={
            pipeline.correlation.findings[0]?.engineeringInterpretation ??
            pipeline.correlation.executiveRecommendation.primaryAction
          }
        />
        <EvidenceBlock
          title="Root Cause Evidence"
          content={pipeline.rootCause.overallRootCause}
        />
      </div>

      <div className="mt-6">
        <h4 className="mb-2 text-sm font-medium">Signals</h4>
        <ul className="grid gap-2 sm:grid-cols-2">
          {pipeline.boilerHealth.signals.slice(0, 6).map((signal) => (
            <li
              key={signal.id}
              className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2 text-sm"
            >
              <span className="font-medium">{signal.title}</span>
              <span className="text-muted-foreground">
                {" "}
                — {signal.currentValue}
                {signal.unit}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="mb-2 text-sm font-medium">Supporting Calculations</h4>
        <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
          {pipeline.explanation.supportingEvidence.map((item) => (
            <li key={item.id}>{item.label}: {item.value}</li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
}

function EvidenceBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-lg border border-border/70 p-4">
      <p className="text-xs font-medium text-muted-foreground uppercase">{title}</p>
      <p className="mt-2 text-sm leading-relaxed">{content}</p>
    </div>
  );
}

export const BoilerEvidencePanel = memo(BoilerEvidencePanelInner);
