"use client";

import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

import { HealthBadge } from "@/components/ui/health-badge";
import { SectionCard } from "@/components/ui/section-card";
import { TrendSparkline } from "@/components/ui/sparkline";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { IKpiCard } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

type ExecutiveKpiCardProps = {
  kpi: IKpiCard;
  showSparkline?: boolean;
  showAnalysisLink?: boolean;
  onOpenAnalysis?: (kpiId: string) => void;
};

function ComparisonIndicator({ kpi }: ExecutiveKpiCardProps) {
  const Icon =
    kpi.comparison.direction === "up"
      ? ArrowUpRight
      : kpi.comparison.direction === "down"
        ? ArrowDownRight
        : ArrowRight;

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-xs font-medium",
        kpi.comparison.isPositive ? "text-emerald-600" : "text-amber-600"
      )}
    >
      <Icon className="size-3.5" />
      <span>{kpi.comparison.value} vs yesterday</span>
    </div>
  );
}

const CAPABILITY_KPI_IDS = ["boiler-efficiency", "specific-gas", "fuel-per-ton"];

export function ExecutiveKpiCard({
  kpi,
  showSparkline = true,
  showAnalysisLink = true,
  onOpenAnalysis,
}: ExecutiveKpiCardProps) {
  const showAnalysis =
    showAnalysisLink ||
    (onOpenAnalysis !== undefined && CAPABILITY_KPI_IDS.includes(kpi.id));

  return (
    <Card className="bg-white shadow-sm">
      <CardContent className="space-y-4 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">
              {kpi.value}
            </p>
          </div>
          <HealthBadge status={kpi.status} />
        </div>

        <ComparisonIndicator kpi={kpi} />
        {showSparkline ? (
          <TrendSparkline
            data={kpi.sparkline}
            title={kpi.label}
            unit={kpi.unit}
          />
        ) : null}

        {showAnalysis ? (
          <Button
            variant="link"
            className="h-auto p-0 text-primary"
            onClick={() => onOpenAnalysis?.(kpi.id)}
          >
            Open Analysis
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

type ExecutiveKpiSectionProps = {
  kpis: IKpiCard[];
  onOpenAnalysis?: (kpiId: string) => void;
};

export function ExecutiveKpiSection({
  kpis,
  onOpenAnalysis,
}: ExecutiveKpiSectionProps) {
  return (
    <SectionCard
      title="Executive KPI"
      description="Decision-first metrics with trend evidence and drill-down access."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {kpis.map((kpi) => (
          <ExecutiveKpiCard
            key={kpi.id}
            kpi={kpi}
            onOpenAnalysis={onOpenAnalysis}
          />
        ))}
      </div>
    </SectionCard>
  );
}
