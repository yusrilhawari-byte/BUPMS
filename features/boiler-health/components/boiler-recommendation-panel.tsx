"use client";

import { memo } from "react";

import { SectionCard } from "@/components/ui/section-card";
import type { MissionControlPipelineResult } from "@/features/dashboard/data/mission-control-pipeline";

type BoilerRecommendationPanelProps = {
  pipeline: MissionControlPipelineResult;
};

function groupActions(
  pipeline: MissionControlPipelineResult
): Record<string, { id: string; title: string; action: string; owner: string }[]> {
  const { actionCenter } = pipeline;

  const immediate = actionCenter.topActions.filter(
    (a) => a.actionType === "Immediate" || a.executionWindow === "Immediate"
  );
  const today = actionCenter.todayActions;
  const monitoring = actionCenter.monitoringActions;
  const optimization = actionCenter.optimizationActions;
  const inspection = actionCenter.actionQueue.filter(
    (a) => a.actionType === "Inspection"
  );
  const shutdown = actionCenter.actionQueue.filter(
    (a) => a.actionType === "Shutdown Preparation"
  );

  const mapItem = (a: {
    id: string;
    title: string;
    recommendedAction: string;
    owner: string;
  }) => ({
    id: a.id,
    title: a.title,
    action: a.recommendedAction,
    owner: a.owner,
  });

  return {
    "Immediate Actions": immediate.map(mapItem),
    "Today's Actions": today.map(mapItem),
    Monitoring: monitoring.map(mapItem),
    Optimization: optimization.map(mapItem),
    Inspection: inspection.map(mapItem),
    "Shutdown Preparation": shutdown.map(mapItem),
  };
}

function BoilerRecommendationPanelInner({
  pipeline,
}: BoilerRecommendationPanelProps) {
  const groups = groupActions(pipeline);

  return (
    <SectionCard
      title="Recommendation Panel"
      description="Action center groupings for operational execution."
      className="mb-6"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group}>
            <h4 className="mb-3 text-sm font-semibold">{group}</h4>
            {items.length === 0 ? (
              <p className="text-sm text-muted-foreground">No items in this queue.</p>
            ) : (
              <ul className="space-y-2">
                {items.map((item) => (
                  <li
                    key={item.id}
                    id={`rec-${item.id}`}
                    className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2"
                  >
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.action}</p>
                    <p className="mt-1 text-xs text-primary">Owner: {item.owner}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export const BoilerRecommendationPanel = memo(BoilerRecommendationPanelInner);
