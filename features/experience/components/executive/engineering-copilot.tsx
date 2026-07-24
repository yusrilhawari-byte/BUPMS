"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { COMPOSITE, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { EngineeringCopilotView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type EngineeringCopilotProps = {
  view: EngineeringCopilotView;
  className?: string;
};

const FIELDS: Array<{ key: keyof EngineeringCopilotView; label: string }> = [
  { key: "todaySummary", label: "Today's Summary" },
  { key: "mostImportantChange", label: "Most Important Change" },
  { key: "mostAffectedEquipment", label: "Most Affected Equipment" },
  { key: "mostProbableCause", label: "Most Probable Cause" },
  { key: "recommendedAction", label: "Recommended Action" },
  { key: "expectedSaving", label: "Expected Saving" },
];

export function EngineeringCopilot({ view, className }: EngineeringCopilotProps) {
  return (
    <section className={cn(COMPOSITE.card, "p-6 sm:p-8", className)} aria-label="Engineering copilot">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className={TYPOGRAPHY.sectionTitle}>Engineering Copilot</h2>
          <p className={TYPOGRAPHY.sectionDescription}>Structured intelligence from existing engines</p>
        </div>
        <div className="rounded-lg border border-border/40 bg-muted/30 px-3 py-2 text-right">
          <p className={TYPOGRAPHY.label}>Confidence</p>
          <p className="text-lg font-semibold tabular-nums">{Math.round(view.confidence * 100)}%</p>
        </div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label }) => (
          <div key={key} className="rounded-lg border border-border/20 bg-muted/10 p-4">
            <dt className={TYPOGRAPHY.label}>{label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-foreground">{String(view[key])}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <Link href={view.investigationHref} className={buttonVariants({ variant: "outline" })}>
          Open Investigation
        </Link>
      </div>
    </section>
  );
}
