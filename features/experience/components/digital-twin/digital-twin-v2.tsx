"use client";

import Link from "next/link";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { ExperienceTrendBadge } from "@/features/experience/components/badges/experience-trend-badge";
import { SectionShell } from "@/features/experience/components/sections/section-shell";
import { TRANSITIONS } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import type { DigitalTwinNodeV2View } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type DigitalTwinV2Props = {
  nodes: DigitalTwinNodeV2View[];
  onSelect?: (node: DigitalTwinNodeV2View) => void;
  className?: string;
};

const STATE_LABELS: Record<DigitalTwinNodeV2View["operationalState"], string> = {
  running: "Running",
  standby: "Standby",
  alarm: "Alarm",
  offline: "Offline",
  maintenance: "Maintenance",
};

/** APP-007 Part G — Digital Twin V2 with selection and investigation highlight. */
export function DigitalTwinV2({ nodes, onSelect, className }: DigitalTwinV2Props) {
  return (
    <SectionShell sectionId="digital-twin" title={productLabel("digitalTwin")} collapsible>
      <div className={cn("space-y-2", className)}>
        {nodes.map((node) => (
          <Link
            key={node.id}
            href={node.href}
            onClick={(e) => {
              if (onSelect) {
                e.preventDefault();
                onSelect(node);
              }
            }}
            style={{ marginLeft: `${node.level * 16}px` }}
            className={cn(
              "group flex items-center justify-between gap-3 rounded-xl border px-4 py-3",
              TRANSITIONS.hover,
              node.isSelected && "border-primary/50 bg-primary/5",
              node.isInvestigationTarget && "ring-1 ring-[var(--status-attention)]/40",
              !node.isSelected && "border-border/30 bg-muted/10 hover:border-border/60 hover:bg-muted/20"
            )}
          >
            <div>
              <p className="text-sm font-medium">{node.name}</p>
              <p className="text-xs text-muted-foreground">{STATE_LABELS[node.operationalState]}</p>
            </div>
            <div className="flex items-center gap-2">
              {node.alarmCount > 0 ? (
                <span className="rounded-full bg-[var(--status-critical)]/20 px-2 py-0.5 text-[10px] font-medium text-[var(--status-critical)]">
                  {node.alarmCount} alarm
                </span>
              ) : null}
              {node.recommendationCount > 0 ? (
                <span className="rounded-full bg-[var(--status-information)]/20 px-2 py-0.5 text-[10px] font-medium">
                  rec
                </span>
              ) : null}
              {node.trendDirection !== "flat" ? (
                <ExperienceTrendBadge
                  direction={node.trendDirection}
                  value=""
                  positive={node.trendDirection === "up"}
                />
              ) : null}
              <ExperienceStatusBadge status={node.status} />
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
