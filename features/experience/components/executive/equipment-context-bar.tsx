"use client";

import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { EquipmentContextView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type EquipmentContextBarProps = {
  context: EquipmentContextView;
  className?: string;
};

export function EquipmentContextBar({ context, className }: EquipmentContextBarProps) {
  const segments = [
    context.plantLabel,
    context.areaLabel,
    context.equipmentLabel,
    context.missionLabel,
    context.shiftLabel,
  ].filter(Boolean) as string[];

  if (segments.length === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1 rounded-xl border border-border/30 bg-muted/20 px-4 py-2.5",
        TYPOGRAPHY.caption,
        className
      )}
      aria-label="Equipment context"
    >
      {segments.map((segment, index) => (
        <span key={`${segment}-${index}`} className="inline-flex items-center gap-1.5">
          {index > 0 ? <span className="text-muted-foreground/60">&gt;</span> : null}
          <span className="font-medium text-foreground">{segment}</span>
        </span>
      ))}
    </div>
  );
}
