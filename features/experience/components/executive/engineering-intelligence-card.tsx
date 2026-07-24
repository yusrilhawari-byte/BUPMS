"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { EngineeringIntelligenceView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type EngineeringIntelligenceCardProps = {
  view: EngineeringIntelligenceView;
  className?: string;
};

const STEPS = [
  { key: "problem", label: "Problem" },
  { key: "reason", label: "Reason" },
  { key: "impact", label: "Impact" },
  { key: "action", label: "Action" },
  { key: "expectedSaving", label: "Expected Saving" },
] as const;

export function EngineeringIntelligenceCard({ view, className }: EngineeringIntelligenceCardProps) {
  return (
    <section className={cn(COMPOSITE.card, "p-6 sm:p-8", className)} aria-label="Engineering intelligence">
      <h2 className={TYPOGRAPHY.sectionTitle}>Engineering Intelligence</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">Problem → action narrative from existing engines</p>

      <ol className="space-y-0">
        {STEPS.map((step, index) => (
          <li key={step.key} className="relative flex gap-4 pb-6 last:pb-0">
            {index < STEPS.length - 1 ? (
              <span className="absolute left-[11px] top-6 h-[calc(100%-12px)] w-px bg-border/40" aria-hidden />
            ) : null}
            <span className="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border/50 bg-muted/40 text-xs font-medium">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className={TYPOGRAPHY.label}>{step.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{view[step.key]}</p>
            </div>
            {index < STEPS.length - 1 ? <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground/40" aria-hidden /> : null}
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border/30 pt-6">
        <div>
          <p className={TYPOGRAPHY.label}>Confidence</p>
          <p className="text-lg font-semibold tabular-nums">{Math.round(view.confidence * 100)}%</p>
        </div>
        <Link href={view.investigationHref} className={cn(buttonVariants({ variant: "outline" }), "ml-auto")}>
          Open Investigation
        </Link>
      </div>
    </section>
  );
}
