"use client";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type CriticalAlertsProps = {
  alerts: Array<{ id: string; title: string; severity: ExperienceStatusId; detail: string }>;
  className?: string;
};

export function CriticalAlertsSection({ alerts, className }: CriticalAlertsProps) {
  if (alerts.length === 0) return null;

  return (
    <section className={cn(COMPOSITE.card, "border-[var(--status-critical)]/20 p-6", className)} aria-label="Critical alerts">
      <h2 className={TYPOGRAPHY.sectionTitle}>Critical Alerts</h2>
      <ul className="mt-4 space-y-3">
        {alerts.map((alert) => (
          <li key={alert.id} className="flex items-start gap-3 rounded-lg border border-border/30 bg-muted/10 p-4">
            <ExperienceStatusBadge status={alert.severity} pulse={alert.severity === "critical"} />
            <div>
              <p className="text-sm font-medium">{alert.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{alert.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
