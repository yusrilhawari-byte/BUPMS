"use client";

import { memo } from "react";
import { AlertTriangle, CheckCircle2, Target, Zap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/ui/section-card";
import type { MissionControlPipelineResult } from "@/features/dashboard/data/mission-control-pipeline";

type BoilerEngineeringSummaryCardProps = {
  pipeline: MissionControlPipelineResult;
  onNavigateTab?: (tab: string) => void;
};

function BoilerEngineeringSummaryCardInner({
  pipeline,
  onNavigateTab,
}: BoilerEngineeringSummaryCardProps) {
  const { executiveView, situationView, riskView, actionView } = pipeline;

  return (
    <SectionCard
      title="Engineering Summary"
      description="Executive decision, situation, risk, and action center synthesis."
      className="mb-6"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          className="rounded-lg border border-border/70 bg-primary/5 p-4 text-left transition-colors hover:bg-primary/10"
          onClick={() => onNavigateTab?.("executive-summary")}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-primary uppercase">
            <CheckCircle2 className="size-3.5" />
            Executive Decision
          </div>
          <p className="text-sm font-semibold leading-snug">
            {executiveView.executiveCard.headline}
          </p>
          <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
            {executiveView.executiveCard.summary}
          </p>
          <Badge className="mt-3" variant="secondary">
            {executiveView.executiveCard.confidence}% confidence
          </Badge>
        </button>

        <button
          type="button"
          className="rounded-lg border border-border/70 bg-muted/20 p-4 text-left transition-colors hover:bg-muted/40"
          onClick={() => onNavigateTab?.("situation")}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase">
            <Target className="size-3.5" />
            Situation
          </div>
          <p className="text-sm font-semibold leading-snug">
            {situationView.situationBanner.headline}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Focus: {situationView.todaysFocus.action ?? "Routine monitoring"}
          </p>
        </button>

        <button
          type="button"
          className="rounded-lg border border-border/70 bg-amber-500/5 p-4 text-left transition-colors hover:bg-amber-500/10"
          onClick={() => onNavigateTab?.("risk")}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-amber-700 uppercase">
            <AlertTriangle className="size-3.5" />
            Risk Radar
          </div>
          <p className="text-sm font-semibold leading-snug">
            {riskView.highestRisk?.title ?? pipeline.riskRadar.overallRisk}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Level: {pipeline.riskRadar.riskLevel}
          </p>
        </button>

        <button
          type="button"
          className="rounded-lg border border-border/70 bg-emerald-500/5 p-4 text-left transition-colors hover:bg-emerald-500/10"
          onClick={() => onNavigateTab?.("action-queue")}
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-emerald-700 uppercase">
            <Zap className="size-3.5" />
            Action Center
          </div>
          <p className="text-sm font-semibold leading-snug">
            {actionView.topActions[0]?.title ?? "No immediate actions"}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {actionView.todayActions.length} action(s) for today
          </p>
        </button>
      </div>

      <div className="mt-4 rounded-lg border border-dashed border-border/70 bg-muted/10 px-4 py-3">
        <p className="text-xs font-medium text-muted-foreground uppercase">
          Recommendation
        </p>
        <p className="mt-1 text-sm">{pipeline.explanation.recommendedAction}</p>
      </div>
    </SectionCard>
  );
}

export const BoilerEngineeringSummaryCard = memo(
  BoilerEngineeringSummaryCardInner
);
