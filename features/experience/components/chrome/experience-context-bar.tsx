"use client";

import { useExperienceWorkspace } from "@/features/experience/hooks/use-experience";
import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperienceContextBarProps = {
  missionLabel?: string | null;
  routeLabel?: string | null;
  shiftLabel?: string | null;
  className?: string;
};

export function ExperienceContextBar({
  missionLabel,
  routeLabel,
  shiftLabel,
  className,
}: ExperienceContextBarProps) {
  const workspace = useExperienceWorkspace();

  const segments = [
    workspace.plantLabel,
    workspace.areaLabel,
    workspace.equipmentLabel,
    shiftLabel,
    missionLabel ?? routeLabel,
  ].filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border border-border/30 bg-muted/20 px-4 py-2",
        TYPOGRAPHY.caption,
        className
      )}
      aria-label="Equipment context"
    >
      {segments.map((segment, index) => (
        <span key={`${segment}-${index}`} className="inline-flex items-center gap-2">
          {index > 0 ? <span className="text-muted-foreground/50">•</span> : null}
          <span className="font-medium text-foreground">{segment}</span>
        </span>
      ))}
    </div>
  );
}
