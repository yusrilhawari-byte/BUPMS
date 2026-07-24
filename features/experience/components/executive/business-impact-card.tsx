"use client";

import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { BusinessImpactView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type BusinessImpactCardProps = {
  view: BusinessImpactView;
  className?: string;
};

const ROWS: Array<{ key: keyof BusinessImpactView; label: string }> = [
  { key: "expectedSaving", label: "Expected Saving" },
  { key: "fuelLoss", label: "Fuel Loss" },
  { key: "productionRisk", label: "Production Risk" },
  { key: "availabilityRisk", label: "Availability Risk" },
  { key: "maintenanceRisk", label: "Maintenance Risk" },
];

export function BusinessImpactCard({ view, className }: BusinessImpactCardProps) {
  return (
    <section className={cn(COMPOSITE.card, "p-6 sm:p-8", className)} aria-label="Business impact">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className={TYPOGRAPHY.sectionTitle}>Business Impact</h2>
          <p className={TYPOGRAPHY.sectionDescription}>Quantified from recommendation engine</p>
        </div>
        <span className="rounded-lg border border-border/40 bg-muted/30 px-3 py-1.5 text-xs font-medium uppercase tracking-wider">
          Priority {view.priority}
        </span>
      </div>

      <dl className="space-y-4">
        {ROWS.map(({ key, label }) => (
          <div key={key} className="flex items-start justify-between gap-4 border-b border-border/20 pb-3 last:border-0">
            <dt className={TYPOGRAPHY.label}>{label}</dt>
            <dd className="text-right text-sm font-medium text-foreground">{view[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
