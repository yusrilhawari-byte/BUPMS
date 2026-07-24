"use client";

import { memo } from "react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import type { MissionControlPipelineResult } from "@/features/dashboard/data/mission-control-pipeline";
import type { IInvestigationEvidence } from "@/shared/evidence/investigation-types";

type BoilerIssueDetailProps = {
  issueId: string;
  investigation: IInvestigationEvidence;
  pipeline: MissionControlPipelineResult;
  equipmentName: string;
  onClose?: () => void;
  onOpenEvidence?: () => void;
};

function BoilerIssueDetailInner({
  issueId,
  investigation,
  pipeline,
  equipmentName,
  onClose,
  onOpenEvidence,
}: BoilerIssueDetailProps) {
  const { executiveView, priorityView, opportunityView, riskView } = pipeline;

  return (
    <SectionCard
      title="Issue Detail"
      description={`Investigation workspace for ${issueId}`}
      className="mb-6"
      action={
        onClose ? (
          <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close issue detail">
            <X />
          </Button>
        ) : null
      }
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold">{investigation.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{investigation.observation}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <DetailField label="Equipment" value={equipmentName} />
          <DetailField
            label="Health"
            value={`${pipeline.boilerHealth.overallHealthScore}/100`}
          />
          <DetailField
            label="Root Cause"
            value={pipeline.rootCause.overallRootCause}
          />
          <DetailField
            label="Priority"
            value={priorityView.topPriority?.title ?? "—"}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <DetailField label="Owner" value={executiveView.executiveCard.owner ?? "—"} />
          <DetailField
            label="Confidence"
            value={`${investigation.confidenceScore}%`}
          />
          <DetailField
            label="Risk Level"
            value={pipeline.riskRadar.riskLevel}
          />
          <DetailField
            label="Action Window"
            value={pipeline.executiveDecisionCard.actionWindow ?? "Today"}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-border/70 p-4">
            <p className="text-xs font-medium text-muted-foreground uppercase">
              Business Impact
            </p>
            <p className="mt-2 text-sm">{investigation.businessImpact}</p>
          </div>
          <div className="rounded-lg border border-border/70 p-4">
            <p className="text-xs font-medium text-muted-foreground uppercase">
              Technical Impact
            </p>
            <p className="mt-2 text-sm">{investigation.engineeringExplanation}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailField
            label="Timeline"
            value={pipeline.timeline.summary.headline}
          />
          <DetailField
            label="Forecast"
            value={pipeline.timeline.forecast.interpretation}
          />
          <DetailField
            label="Recommendation"
            value={pipeline.explanation.recommendedAction}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            Risk: {riskView.highestRisk?.severity ?? pipeline.riskRadar.riskLevel}
          </Badge>
          <Badge variant="outline">
            Opportunity: {opportunityView.topOpportunity ?? "None"}
          </Badge>
        </div>

        {onOpenEvidence ? (
          <Button onClick={onOpenEvidence}>Open Evidence Panel</Button>
        ) : null}
      </div>
    </SectionCard>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/70 bg-muted/10 px-3 py-2">
      <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium leading-snug">{value}</p>
    </div>
  );
}

export const BoilerIssueDetail = memo(BoilerIssueDetailInner);
