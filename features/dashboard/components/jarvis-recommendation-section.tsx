"use client";

import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import type { IRecommendation } from "@/shared/interfaces";

type JarvisRecommendationSectionProps = {
  recommendation: IRecommendation;
  onViewEvidence?: () => void;
};

export function JarvisRecommendationSection({
  recommendation,
  onViewEvidence,
}: JarvisRecommendationSectionProps) {
  return (
    <SectionCard
      title="JARVIS Recommendation"
      description="AI-assisted engineering insight with confidence scoring."
    >
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Observation
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            {recommendation.observation}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Possible Root Cause
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            {recommendation.possibleRootCause}
          </p>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border/70 bg-primary/5 px-4 py-3">
          <span className="text-sm font-medium">Confidence Score</span>
          <span className="text-lg font-semibold text-primary">
            {recommendation.confidenceScore}%
          </span>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Recommended Action
          </p>
          <p className="mt-1 text-sm leading-relaxed">
            {recommendation.recommendedAction}
          </p>
        </div>

        <Button className="w-full" onClick={onViewEvidence}>
          View Evidence
        </Button>
      </div>
    </SectionCard>
  );
}
