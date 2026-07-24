"use client";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { PrimaryKpiView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type PrimaryKpiSectionProps = {
  kpis: PrimaryKpiView[];
  className?: string;
};

const PRIORITY_WIDTH: Record<PrimaryKpiView["priority"], string> = {
  critical: "sm:col-span-2 lg:col-span-2",
  warning: "sm:col-span-1 lg:col-span-1",
  normal: "sm:col-span-1",
  informational: "sm:col-span-1",
};

export function PrimaryKpiSection({ kpis, className }: PrimaryKpiSectionProps) {
  if (kpis.length === 0) return null;

  return (
    <section className={cn("space-y-4", className)} aria-label="Primary KPIs">
      <h2 className={TYPOGRAPHY.sectionTitle}>Primary KPI</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <article
            key={kpi.id}
            className={cn(
              COMPOSITE.card,
              "p-5 sm:p-6",
              PRIORITY_WIDTH[kpi.priority],
              index === 0 && "lg:row-span-1"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <p className={TYPOGRAPHY.label}>{kpi.label}</p>
              <ExperienceStatusBadge status={kpi.status} label={kpi.priority} />
            </div>
            <p className={cn("mt-3 tabular-nums", index === 0 ? TYPOGRAPHY.kpiPrimary : TYPOGRAPHY.kpiSecondary)}>
              {kpi.value}
              {kpi.unit ? <span className="ml-1 text-base font-normal text-muted-foreground">{kpi.unit}</span> : null}
            </p>
            {kpi.comparison ? <p className="mt-2 text-xs text-muted-foreground">{kpi.comparison}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
