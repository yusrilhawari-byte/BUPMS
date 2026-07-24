"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, FileDown } from "lucide-react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { TrendChart } from "@/components/ui/mini-trend-chart";
import type {
  MissionControlEvidenceTab,
  MissionControlPipelineResult,
} from "@/features/dashboard/data/mission-control-pipeline";
import { mapTimelineToEvidenceTrend } from "@/features/engineering-health/history";
import { MISSION_CONTROL_ROUTE } from "@/lib/constants/investigation-routes";

type MissionControlEvidenceDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pipeline: MissionControlPipelineResult;
  activeTab?: MissionControlEvidenceTab;
  scrollTarget?: string | null;
  onExport?: () => void;
};

const TAB_ITEMS: { id: MissionControlEvidenceTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "health", label: "Health" },
  { id: "timeline", label: "Timeline" },
  { id: "forecast", label: "Forecast" },
  { id: "correlation", label: "Correlation" },
  { id: "root-cause", label: "Root Cause" },
  { id: "recommendation", label: "Recommendation" },
  { id: "priority", label: "Priority" },
  { id: "opportunity", label: "Opportunity" },
  { id: "situation", label: "Situation" },
  { id: "risk", label: "Risk" },
  { id: "action-queue", label: "Action Queue" },
  { id: "executive-summary", label: "Executive Summary" },
];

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

export function MissionControlEvidenceDrawer({
  open,
  onOpenChange,
  pipeline,
  activeTab = "overview",
  scrollTarget,
  onExport,
}: MissionControlEvidenceDrawerProps) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const trendData = mapTimelineToEvidenceTrend(pipeline.timeline);
  const { executiveView, priorityView, opportunityView, situationView, riskView, actionView } =
    pipeline;

  useEffect(() => {
    if (!open || !scrollTarget) return;
    const timer = window.setTimeout(() => {
      const node = scrollRef.current?.querySelector(`#${scrollTarget}`);
      node?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [open, scrollTarget, activeTab]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col overflow-hidden sm:max-w-xl"
      >
        <SheetHeader className="border-b border-border/70 pb-4">
          <SheetTitle>{pipeline.executiveDecisionCard.headline}</SheetTitle>
          <SheetDescription>
            {pipeline.boilerHealth.boilerName} — Engineering Evidence Package
          </SheetDescription>
        </SheetHeader>

        <Tabs
          defaultValue={activeTab}
          key={`${open}-${activeTab}`}
          className="flex min-h-0 flex-1 flex-col gap-3 py-3"
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 bg-muted/40 p-1">
            {TAB_ITEMS.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="text-xs">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto pr-1">
            <TabsContent value="overview" className="space-y-4">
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
              <TrendChart
                series={trendData.series}
                title="Health trend evidence"
              />
            </TabsContent>

            <TabsContent value="health" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <SectionBlock
                title="Trend"
                content={pipeline.timeline.summary.headline}
              />
              <SectionBlock
                title="Interpretation"
                content={pipeline.timeline.trend.interpretation}
              />
              <TrendChart series={trendData.series} title="Historical timeline" />
            </TabsContent>

            <TabsContent value="forecast" className="space-y-4">
              <SectionBlock
                title="7-Day Forecast"
                content={`${pipeline.timeline.forecast.points.find((p) => p.horizon === "7-days")?.projectedScore ?? "—"}/100 — ${pipeline.timeline.forecast.forecastStatus}`}
              />
              <SectionBlock
                title="Interpretation"
                content={pipeline.timeline.forecast.interpretation}
              />
            </TabsContent>

            <TabsContent value="correlation" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="root-cause" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="recommendation" className="space-y-4">
              <SectionBlock
                id="recommended-action"
                title="Recommended Action"
                content={pipeline.explanation.recommendedAction}
              />
              <SectionBlock
                title="Engineering Narrative"
                content={pipeline.explanation.engineeringNarrative.join(" ")}
              />
            </TabsContent>

            <TabsContent value="priority" className="space-y-4">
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
                items={pipeline.operationalPriority.todayActions.map(
                  (i) => i.title
                )}
              />
              <ListBlock
                title="Next Shift"
                items={pipeline.operationalPriority.nextShiftActions.map(
                  (i) => i.title
                )}
              />
            </TabsContent>

            <TabsContent value="opportunity" className="space-y-4">
              <SectionBlock
                title="Top Opportunity"
                content={opportunityView.topOpportunity ?? "No opportunity identified"}
              />
              <SectionBlock
                title="Estimated Saving"
                content={opportunityView.estimatedSaving ?? "—"}
              />
              <SectionBlock
                title="ROI"
                content={opportunityView.roi ?? "—"}
              />
            </TabsContent>

            <TabsContent value="situation" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="risk" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="action-queue" className="space-y-4">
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
            </TabsContent>

            <TabsContent value="executive-summary" className="space-y-4">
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
            </TabsContent>
          </div>
        </Tabs>

        <div className="mt-auto space-y-2 border-t border-border/70 pt-4">
          <Button className="w-full" onClick={onExport}>
            <FileDown />
            Export Investigation
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push(MISSION_CONTROL_ROUTE)}
          >
            <ArrowLeft />
            Back to Mission Control
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export type { MissionControlEvidenceTab };
