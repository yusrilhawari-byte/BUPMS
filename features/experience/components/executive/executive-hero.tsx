"use client";

import Link from "next/link";
import { Minus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { ExperienceTrendBadge } from "@/features/experience/components/badges/experience-trend-badge";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { ExecutiveHeroView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type ExecutiveHeroProps = {
  view: ExecutiveHeroView;
  className?: string;
};

export function ExecutiveHero({ view, className }: ExecutiveHeroProps) {
  return (
    <section className={cn(COMPOSITE.hero, "space-y-8 p-6 sm:p-8", className)} aria-label="Executive decision hero">
      <div className="space-y-2">
        <p className={TYPOGRAPHY.heroGreeting}>{view.greeting}</p>
        <p className={TYPOGRAPHY.heroSubline}>{view.shiftLabel}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className={TYPOGRAPHY.label}>Plant Status</span>
            <ExperienceStatusBadge status={view.plantStatus} label={view.plantStatusLabel} pulse={view.plantStatus === "critical"} />
          </div>

          <div className="space-y-4">
            <div>
              <p className={TYPOGRAPHY.label}>What Happened</p>
              <p className="mt-1 text-lg font-medium text-foreground">{view.whatHappened}</p>
            </div>
            <div>
              <p className={TYPOGRAPHY.label}>Affected Equipment</p>
              <p className="mt-1 text-sm text-foreground">{view.affectedEquipment.join(" · ")}</p>
            </div>
            <div>
              <p className={TYPOGRAPHY.label}>Most Probable Cause</p>
              <p className="mt-1 text-sm text-muted-foreground">{view.probableCause}</p>
            </div>
            <div>
              <p className={TYPOGRAPHY.label}>Recommended Action</p>
              <p className="mt-1 text-sm font-medium text-foreground">{view.recommendedAction}</p>
            </div>
            <div>
              <p className={TYPOGRAPHY.label}>Potential Impact</p>
              <p className="mt-1 text-sm text-[var(--status-attention)]">{view.potentialImpact}</p>
            </div>
          </div>

          <Link href={view.investigateHref} className={buttonVariants({ size: "lg" })}>
            {view.investigateLabel}
          </Link>
        </div>

        <div className="space-y-4">
          {view.metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl border border-border/30 bg-card/60 p-5">
              <p className={TYPOGRAPHY.label}>{metric.label}</p>
              <div className="mt-2 flex items-end gap-2">
                <p className={TYPOGRAPHY.kpiSecondary}>{metric.value}</p>
                {metric.trend === "up" ? (
                  <ExperienceTrendBadge direction="up" value="" positive />
                ) : metric.trend === "down" ? (
                  <ExperienceTrendBadge direction="down" value="" />
                ) : (
                  <Minus className="size-4 text-muted-foreground" aria-hidden />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
