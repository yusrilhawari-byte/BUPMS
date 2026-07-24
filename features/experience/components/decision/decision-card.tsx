"use client";

import Link from "next/link";
import { Minus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { ExperienceTrendBadge } from "@/features/experience/components/badges/experience-trend-badge";
import { SectionShell } from "@/features/experience/components/sections/section-shell";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import type { DecisionCardView } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type DecisionCardProps = {
  view: DecisionCardView;
  className?: string;
};

/**
 * APP-007 Part C — Universal Decision Card.
 * Replaces Executive Hero, Mission Hero, Boiler Hero, Water Hero.
 */
export function DecisionCard({ view, className }: DecisionCardProps) {
  return (
    <SectionShell sectionId="hero" title={productLabel("decisionCard")} collapsible={false}>
      <div className={cn(COMPOSITE.hero, "space-y-8 border-0 bg-transparent p-0 shadow-none", className)}>
        <div className="space-y-2">
          <p className={TYPOGRAPHY.heroGreeting}>{view.greeting}</p>
          <p className={TYPOGRAPHY.heroSubline}>{view.shiftLabel}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className={TYPOGRAPHY.label}>{productLabel("plantStatus")}</span>
              <ExperienceStatusBadge
                status={view.plantStatus}
                label={view.plantStatusLabel}
                pulse={view.plantStatus === "critical"}
              />
            </div>

            <DecisionRow label="What happened?" value={view.whatHappened} emphasis />
            <DecisionRow label="What equipment?" value={view.affectedEquipment.join(" · ")} />
            <DecisionRow label="Root cause" value={view.probableCause} />
            <DecisionRow label="Business impact" value={view.businessImpact} emphasis />
            <DecisionRow label="Recommended action" value={view.recommendedAction} emphasis />
            <DecisionRow label="Estimated saving" value={view.estimatedSaving} />
            <DecisionRow label="Priority" value={view.priority} />
            <DecisionRow label="What if ignored?" value={view.potentialImpact} warning />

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
      </div>
    </SectionShell>
  );
}

function DecisionRow({
  label,
  value,
  emphasis,
  warning,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
  warning?: boolean;
}) {
  return (
    <div>
      <p className={TYPOGRAPHY.label}>{label}</p>
      <p
        className={cn(
          "mt-1 text-sm",
          emphasis && "font-medium text-foreground",
          warning && "text-[var(--status-attention)]",
          !emphasis && !warning && "text-muted-foreground"
        )}
      >
        {value}
      </p>
    </div>
  );
}
