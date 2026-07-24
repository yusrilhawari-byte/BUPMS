"use client";

import { memo, useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrendChart } from "@/components/ui/mini-trend-chart";
import type { MissionControlPipelineResult } from "@/features/dashboard/data/mission-control-pipeline";
import type { BoilerWorkspaceTabId } from "@/features/boiler-health/constants/boiler-workspace-config";
import { mapTimelineToEvidenceTrend } from "@/features/engineering-health/history";

function SectionBlock({
  title,
  content,
  id,
}: {
  title: string;
  content: string;
  id?: string;
}) {
  return (
    <div id={id}>
      <h3 className="mb-2 text-sm font-medium">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
      <Separator className="mt-4" />
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="mb-2 text-sm font-medium">{title}</h3>
      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Separator className="mt-4" />
    </div>
  );
}

type EngineeringPipelinePanelProps = {
  pipeline: MissionControlPipelineResult;
  tab: BoilerWorkspaceTabId;
  highlightRecommendationId?: string | null;
};

function EngineeringPipelinePanelInner({
  pipeline,
  tab,
  highlightRecommendationId,
}: EngineeringPipelinePanelProps) {
  const trendData = useMemo(
    () => mapTimelineToEvidenceTrend(pipeline.timeline),
    [pipeline.timeline]
  );

  const {
    executiveView,
    priorityView,
    opportunityView,
    situationView,
    riskView,
    actionView,
  } = pipeline;

  switch (tab) {
    case "overview":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Executive Headline"
            content={executiveView.executiveCard.headline}
          />
          <SectionBlock
            title="Summary"
            content={executiveView.executiveCard.summary}
          />
          <div className="flex items-center justify-between rounded-lg border border-border/70 bg-primary/5 px-4 py-3">
            <span className="text-sm font-medium">Confidence</span>
            <Badge>{executiveView.executiveCard.confidence}%</Badge>
          </div>
          <TrendChart series={trendData.series} title="Health trend evidence" />
        </div>
      );

    case "health":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Health Score"
            content={`${pipeline.boilerHealth.overallHealthScore}/100 — ${pipeline.boilerHealth.healthStatus}`}
          />
          <SectionBlock
            title="Executive Summary"
            content={pipeline.boilerHealth.executiveSummary.narrative}
          />
          <ListBlock
            title="Top Findings"
            items={pipeline.boilerHealth.topFindings}
          />
        </div>
      );

    case "timeline":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Trend"
            content={pipeline.timeline.summary.headline}
          />
          <SectionBlock
            title="Interpretation"
            content={pipeline.timeline.trend.interpretation}
          />
          <TrendChart series={trendData.series} title="Historical timeline" />
        </div>
      );

    case "forecast":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="7-Day Forecast"
            content={`${pipeline.timeline.forecast.points.find((p) => p.horizon === "7-days")?.projectedScore ?? "—"}/100 — ${pipeline.timeline.forecast.forecastStatus}`}
          />
          <SectionBlock
            title="Interpretation"
            content={pipeline.timeline.forecast.interpretation}
          />
        </div>
      );

    case "correlation":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Correlation Analysis"
            content={
              pipeline.correlation.findings[0]?.engineeringInterpretation ??
              pipeline.correlation.executiveRecommendation.primaryAction
            }
          />
          <ListBlock
            title="Findings"
            items={pipeline.correlation.findings.map((f) => f.title)}
          />
        </div>
      );

    case "root-cause":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Overall Root Cause"
            content={pipeline.rootCause.overallRootCause}
          />
          <ListBlock
            title="Alternative Causes"
            items={pipeline.rootCause.alternativeCauses}
          />
          <ListBlock
            title="Verification Plan"
            items={pipeline.rootCause.verificationPlan.map(
              (v) => v.inspectionPoint
            )}
          />
        </div>
      );

    case "recommendation":
      return (
        <div className="space-y-4">
          <SectionBlock
            id={
              highlightRecommendationId
                ? `rec-${highlightRecommendationId}`
                : "recommended-action"
            }
            title="Recommended Action"
            content={pipeline.explanation.recommendedAction}
          />
          <SectionBlock
            title="Engineering Narrative"
            content={pipeline.explanation.engineeringNarrative.join(" ")}
          />
        </div>
      );

    case "priority":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Top Priority"
            content={
              priorityView.topPriority
                ? `${priorityView.topPriority.title} — ${priorityView.topPriority.action}`
                : "No immediate priority"
            }
          />
          <ListBlock
            title="Priority Queue"
            items={pipeline.operationalPriority.todayActions.map((i) => i.title)}
          />
          <ListBlock
            title="Next Shift"
            items={pipeline.operationalPriority.nextShiftActions.map(
              (i) => i.title
            )}
          />
        </div>
      );

    case "opportunity":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Top Opportunity"
            content={opportunityView.topOpportunity ?? "No opportunity identified"}
          />
          <SectionBlock
            title="Estimated Saving"
            content={opportunityView.estimatedSaving ?? "—"}
          />
          <SectionBlock title="ROI" content={opportunityView.roi ?? "—"} />
        </div>
      );

    case "situation":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Situation Banner"
            content={situationView.situationBanner.headline}
          />
          <SectionBlock
            title="Today's Focus"
            content={situationView.todaysFocus.action ?? "—"}
          />
          <SectionBlock
            title="Shift Status"
            content={`${situationView.shiftStatus.situation} — ${situationView.shiftStatus.urgency}`}
          />
        </div>
      );

    case "risk":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Highest Risk"
            content={
              riskView.highestRisk
                ? `${riskView.highestRisk.title} (${riskView.highestRisk.severity})`
                : pipeline.riskRadar.overallRisk
            }
          />
          <ListBlock
            title="Emerging Risks"
            items={riskView.emergingRisks.map((r) => r.title)}
          />
        </div>
      );

    case "action-queue":
      return (
        <div className="space-y-4">
          <ListBlock
            title="Top Actions"
            items={actionView.topActions.map((a) => a.title)}
          />
          <ListBlock
            title="Today Actions"
            items={actionView.todayActions.map((a) => a.title)}
          />
          <ListBlock
            title="Owner Queue"
            items={Object.entries(actionView.ownerQueue).flatMap(
              ([owner, items]) =>
                items.map((item) => `${owner}: ${item.title}`)
            )}
          />
        </div>
      );

    case "executive-summary":
      return (
        <div className="space-y-4">
          <SectionBlock
            title="Executive Summary"
            content={executiveView.executiveCard.summary}
          />
          <SectionBlock
            title="Business Impact"
            content={executiveView.executiveCard.businessImpact}
          />
          <SectionBlock
            title="Top Risk"
            content={executiveView.executiveCard.topRisk ?? "—"}
          />
          <SectionBlock
            title="Owner"
            content={executiveView.executiveCard.owner ?? "—"}
          />
          <ListBlock
            title="Highlights"
            items={[
              pipeline.executiveDecisionCard.highlights.topPriority,
              pipeline.executiveDecisionCard.highlights.topOpportunity,
              pipeline.executiveDecisionCard.highlights.topRisk,
              pipeline.executiveDecisionCard.highlights.topAction,
            ].filter((item): item is string => Boolean(item))}
          />
        </div>
      );

    default:
      return null;
  }
}

export const EngineeringPipelinePanel = memo(EngineeringPipelinePanelInner);
