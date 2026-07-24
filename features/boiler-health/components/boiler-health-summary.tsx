import { BoilerHealthScore } from "@/features/boiler-health/components/boiler-health-score";
import { BoilerIdentityCard } from "@/features/boiler-health/components/boiler-identity-card";
import { BoilerImageCard } from "@/features/boiler-health/components/boiler-image-card";
import { ExecutiveSummaryCard } from "@/features/boiler-health/components/executive-summary-card";
import { HealthBreakdownCard } from "@/features/boiler-health/components/health-breakdown-card";
import { HealthTimelineCard } from "@/features/boiler-health/components/health-timeline-card";
import { PriorityIssueCard } from "@/features/boiler-health/components/priority-issue-card";
import { QuickActionsCard } from "@/features/boiler-health/components/quick-actions-card";
import type { BoilerHealthData } from "@/features/boiler-health/types";

type BoilerHealthSummaryProps = {
  data: BoilerHealthData;
  activeIssueId?: string | null;
  onViewEvidence?: () => void;
  onQuickAction?: (actionId: string) => void;
  onKpiAnalysis?: (kpiId: string) => void;
  onIssueSelect?: (issueId: string) => void;
};

export function BoilerHealthSummary({
  data,
  activeIssueId,
  onViewEvidence,
  onQuickAction,
  onKpiAnalysis,
  onIssueSelect,
}: BoilerHealthSummaryProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <BoilerIdentityCard identity={data.identity} />
        <BoilerImageCard boilerName={data.identity.boilerName} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <BoilerHealthScore data={data.healthScore} />
        <HealthBreakdownCard items={data.breakdown} />
      </div>

      <ExecutiveSummaryCard
        kpis={data.executiveKpis}
        onKpiAnalysis={onKpiAnalysis}
      />

      {data.timeline ? <HealthTimelineCard timeline={data.timeline} /> : null}

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <PriorityIssueCard
          issue={data.priorityIssue}
          isActive={activeIssueId === data.priorityIssue.id}
          onViewEvidence={onViewEvidence}
          onSelect={onIssueSelect}
        />
        <QuickActionsCard
          actions={data.quickActions}
          onAction={onQuickAction}
        />
      </div>
    </div>
  );
}
