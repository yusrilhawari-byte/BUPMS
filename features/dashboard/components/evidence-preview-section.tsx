"use client";

import { Button } from "@/components/ui/button";
import { TrendChart } from "@/components/ui/mini-trend-chart";
import { SectionCard } from "@/components/ui/section-card";
import type { IEvidenceTrend } from "@/shared/interfaces";

type EvidencePreviewSectionProps = {
  evidence: IEvidenceTrend;
  onOpenFullAnalysis?: () => void;
};

export function EvidencePreviewSection({
  evidence,
  onOpenFullAnalysis,
}: EvidencePreviewSectionProps) {
  return (
    <SectionCard
      title="Evidence Preview"
      description="Fuel vs feedwater trend — charts as engineering evidence."
    >
      <div className="space-y-4">
        <TrendChart series={evidence.series} title="Fuel vs Feedwater trend" />

        <div className="rounded-lg border border-dashed border-border/80 bg-muted/20 px-4 py-3">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Correlation Preview
          </p>
          <p className="mt-1 text-sm">{evidence.correlation}</p>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={onOpenFullAnalysis}
        >
          Open Full Analysis
        </Button>
      </div>
    </SectionCard>
  );
}
