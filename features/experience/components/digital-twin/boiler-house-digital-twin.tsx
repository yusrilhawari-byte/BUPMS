"use client";

import Link from "next/link";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { COMPOSITE, TRANSITIONS, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import type { DigitalTwinNodeView } from "@/features/experience/types/executive-view.types";
import { cn } from "@/lib/utils";

type BoilerHouseDigitalTwinProps = {
  nodes: DigitalTwinNodeView[];
  className?: string;
  onSelect?: (node: DigitalTwinNodeView) => void;
};

const STATE_LABELS: Record<DigitalTwinNodeView["operationalState"], string> = {
  running: "Running",
  standby: "Standby",
  alarm: "Alarm",
  offline: "Offline",
  maintenance: "Maintenance",
};

export function BoilerHouseDigitalTwin({ nodes, className, onSelect }: BoilerHouseDigitalTwinProps) {
  return (
    <section className={cn(COMPOSITE.card, "p-6 sm:p-8", className)} aria-label="Boiler house digital twin">
      <h2 className={TYPOGRAPHY.sectionTitle}>Boiler House Digital Twin</h2>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">Equipment hierarchy from master data</p>

      <div className="relative space-y-2 pl-4">
        {nodes.map((node, index) => (
          <div key={node.id} className="relative">
            {index < nodes.length - 1 ? (
              <span
                className="absolute -left-4 top-6 h-[calc(100%+8px)] w-px bg-border/40"
                style={{ marginLeft: `${Math.min(node.level, 4) * 12}px` }}
                aria-hidden
              />
            ) : null}
            <Link
              href={node.href}
              onClick={(e) => {
                if (onSelect) {
                  e.preventDefault();
                  onSelect(node);
                }
              }}
              style={{ marginLeft: `${node.level * 16}px` }}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border border-border/30 bg-muted/10 px-4 py-3",
                TRANSITIONS.fast,
                "hover:border-border/60 hover:bg-muted/20"
              )}
            >
              <div>
                <p className="text-sm font-medium">{node.name}</p>
                <p className="text-xs text-muted-foreground">{STATE_LABELS[node.operationalState]}</p>
              </div>
              <ExperienceStatusBadge status={node.status} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
