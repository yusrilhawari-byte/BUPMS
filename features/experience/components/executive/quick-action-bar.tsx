"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { TRANSITIONS } from "@/features/experience/constants/design-tokens";
import type { QuickActionView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type QuickActionBarProps = {
  actions: QuickActionView[];
  className?: string;
};

export function QuickActionBar({ actions, className }: QuickActionBarProps) {
  if (actions.length === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border border-border/30 bg-muted/20 p-3",
        TRANSITIONS.fast,
        className
      )}
      aria-label="Quick actions"
    >
      {actions.map((action) => (
        <Link
          key={action.id}
          href={action.href}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), TRANSITIONS.fast)}
        >
          {action.label}
        </Link>
      ))}
    </div>
  );
}

export const EXECUTIVE_QUICK_ACTIONS: QuickActionView[] = [
  { id: "investigate-boiler", label: "Investigate Boiler", href: "/boiler?health=true&openEvidence=true" },
  { id: "continue-mission", label: "Continue Mission", href: "/logsheet" },
  { id: "review-alarm", label: "Review Alarm", href: "/mission-control" },
  { id: "generate-report", label: "Generate Report", href: "/reports/export" },
];

export const MISSION_QUICK_ACTIONS: QuickActionView[] = [
  { id: "continue-route", label: "Continue Route", href: "/logsheet" },
  { id: "open-logsheet", label: "Open Logsheet", href: "/logsheet" },
  { id: "review-findings", label: "Review Findings", href: "/mission-control" },
  { id: "generate-recommendation", label: "Generate Recommendation", href: "/analysis" },
];

export const BOILER_QUICK_ACTIONS: QuickActionView[] = [
  { id: "combustion", label: "Combustion Analysis", href: "/boiler?discipline=combustion&openEvidence=true" },
  { id: "burner", label: "Review Burner", href: "/boiler?capability=burner-tuning" },
  { id: "trend", label: "Trend", href: "/boiler?tab=timeline" },
  { id: "compare", label: "Compare Yesterday", href: "/boiler?compare=yesterday" },
  { id: "export", label: "Export", href: "/reports/export" },
];

export const WATER_TREATMENT_QUICK_ACTIONS: QuickActionView[] = [
  { id: "softener", label: "Inspect Softener", href: "/boiler?discipline=water-treatment" },
  { id: "regeneration", label: "Regeneration", href: "/boiler?discipline=water-treatment&tab=recommendation" },
  { id: "chemistry", label: "Chemistry", href: "/boiler?discipline=water-treatment&tab=health" },
  { id: "trend", label: "Trend", href: "/boiler?discipline=water-treatment&tab=timeline" },
  { id: "analysis", label: "Analysis", href: "/analysis" },
];
