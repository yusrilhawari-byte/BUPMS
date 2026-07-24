"use client";

import { SPACING } from "@/features/experience/constants/design-tokens";
import {
  SECTION_REGISTRY,
  type ExperienceSectionId,
} from "@/features/experience/components/sections/section-registry";
import type { ExperiencePageSections } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type ExperiencePageProps = ExperiencePageSections & {
  className?: string;
};

/** APP-007 Sprint 1 Part 1 — Universal Page Orchestrator. */
export function ExperiencePage({
  quickActions,
  context,
  hero,
  criticalAlerts,
  copilot,
  primaryKpi,
  engineeringPanels,
  timeline,
  activity,
  explorer,
  digitalTwin,
  evidence,
  internals,
  workspace,
  className,
}: ExperiencePageProps) {
  const slots: Record<ExperienceSectionId, React.ReactNode | undefined> = {
    "quick-actions": quickActions,
    context,
    hero,
    "critical-alerts": criticalAlerts,
    copilot,
    "primary-kpi": primaryKpi,
    "engineering-panels": engineeringPanels,
    timeline,
    activity,
    explorer,
    "digital-twin": digitalTwin,
    evidence,
    internals,
    workspace,
  };

  const orderedSections = [...SECTION_REGISTRY]
    .sort((a, b) => a.order - b.order)
    .map((meta) => slots[meta.id])
    .filter(Boolean);

  return (
    <div className={cn("flex flex-col", SPACING.sectionGap, className)}>
      {orderedSections.map((section, index) => (
        <div key={index}>{section}</div>
      ))}
    </div>
  );
}
