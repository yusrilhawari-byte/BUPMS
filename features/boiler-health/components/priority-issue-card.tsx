import { ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import type { PriorityIssue } from "@/features/boiler-health/types";
import { cn } from "@/lib/utils";

type PriorityIssueCardProps = {
  issue: PriorityIssue;
  isActive?: boolean;
  onViewEvidence?: () => void;
  onSelect?: (issueId: string) => void;
};

export function PriorityIssueCard({
  issue,
  isActive = false,
  onViewEvidence,
  onSelect,
}: PriorityIssueCardProps) {
  return (
    <SectionCard
      title="Priority Issue"
      description="Highest-impact issue requiring engineering attention."
      className={cn(
        "transition-all",
        isActive && "ring-2 ring-primary/30"
      )}
    >
      <button
        type="button"
        className="w-full space-y-4 text-left"
        onClick={() => onSelect?.(issue.id)}
        aria-pressed={isActive}
      >
        <div>
          <p className="text-base font-semibold">{issue.title}</p>
          <p className="mt-2 text-sm text-muted-foreground">{issue.impact}</p>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border/70 bg-primary/5 px-4 py-3">
          <span className="text-sm font-medium">Confidence</span>
          <span className="text-lg font-semibold text-primary">
            {issue.confidence}%
          </span>
        </div>
      </button>

      <Button className="w-full" onClick={onViewEvidence}>
        View Evidence
        <ChevronRight />
      </Button>
    </SectionCard>
  );
}
