"use client";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { BACKGROUND, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import type { ExperienceStatusId } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type StatusStripProps = {
  plantStatus: ExperienceStatusId;
  plantStatusLabel: string;
  lastUpdate?: string;
  shift?: string;
  className?: string;
};

export function StatusStrip({ plantStatus, plantStatusLabel, lastUpdate, shift, className }: StatusStripProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-xl border border-border/30 px-4 py-2.5",
        BACKGROUND.muted,
        className
      )}
      aria-label="Plant status strip"
    >
      <span className={TYPOGRAPHY.label}>{productLabel("plantStatus")}</span>
      <ExperienceStatusBadge status={plantStatus} label={plantStatusLabel} />
      {shift ? <span className="text-xs text-muted-foreground">Shift: {shift}</span> : null}
      {lastUpdate ? <span className="ml-auto text-xs tabular-nums text-muted-foreground">Updated {lastUpdate}</span> : null}
    </div>
  );
}
