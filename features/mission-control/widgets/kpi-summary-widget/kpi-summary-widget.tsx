"use client";

import { Button } from "@/components/ui/button";
import { HealthBadge } from "@/components/ui/health-badge";
import type { KpiSummaryView } from "@/features/platform-runtime/read-model/types/mission-control-operations.read-model";

type KpiSummaryWidgetProps = {
  kpis: KpiSummaryView[];
  onView?: (kpiId: string) => void;
};

export function KpiSummaryWidget({ kpis, onView }: KpiSummaryWidgetProps) {
  const warningCount = kpis.filter((k) => k.status === "warning" || k.status === "critical").length;
  const primary = kpis[0];

  return (
    <article className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-muted-foreground">KPI Summary</h3>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{kpis.length}</p>
      <div className="mt-2">
        <HealthBadge
          status={warningCount > 0 ? "warning" : "healthy"}
          label={warningCount > 0 ? `${warningCount} Need Attention` : "All Stable"}
        />
      </div>
      <div className="mt-3 flex-1 space-y-1 text-sm text-muted-foreground">
        {primary ? (
          <>
            <p className="line-clamp-1">
              {primary.label}: {primary.value}
            </p>
            {kpis[1] ? (
              <p className="line-clamp-1">
                {kpis[1].label}: {kpis[1].value}
              </p>
            ) : null}
          </>
        ) : null}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {kpis.slice(0, 4).map((kpi) => (
          <button
            key={kpi.id}
            type="button"
            onClick={() => onView?.(kpi.id)}
            className="rounded-lg border border-border/60 px-2 py-1.5 text-left text-xs hover:bg-muted/40"
          >
            <span className="block truncate font-medium">{kpi.label}</span>
            <span className="text-muted-foreground">{kpi.value}</span>
          </button>
        ))}
      </div>
      <Button
        variant="outline"
        size="sm"
        className="mt-4 w-full"
        onClick={() => onView?.(primary?.id ?? "boiler-efficiency")}
      >
        Open Analysis
      </Button>
    </article>
  );
}
