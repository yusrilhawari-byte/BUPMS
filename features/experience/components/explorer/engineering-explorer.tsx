"use client";

import { ChevronRight } from "lucide-react";

import { ExperienceStatusBadge } from "@/features/experience/components/badges/experience-status-badge";
import { SectionShell } from "@/features/experience/components/sections/section-shell";
import { TRANSITIONS, TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { productLabel } from "@/features/experience/constants/product-language";
import { useInvestigationContext } from "@/features/experience/context/investigation-context";
import type { ExplorerNodeView } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type EngineeringExplorerProps = {
  nodes: ExplorerNodeView[];
  className?: string;
};

export function EngineeringExplorer({ nodes, className }: EngineeringExplorerProps) {
  const investigation = useInvestigationContext();
  const flat = flattenNodes(nodes);

  return (
    <SectionShell sectionId="explorer" title={productLabel("explorer")} collapsible defaultCollapsed={false}>
      <div className={cn("space-y-1", className)}>
        {flat.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => {
              investigation.selectEquipment(node.id, node.name);
              investigation.setInvestigation({
                areaLabel: node.parentId === "plant-a" ? node.name : investigation.areaLabel,
              });
            }}
            style={{ paddingLeft: `${node.level * 16 + 8}px` }}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-left",
              TRANSITIONS.hover,
              investigation.equipmentId === node.id && "border-border/50 bg-muted/30",
              "hover:border-border/40 hover:bg-muted/20"
            )}
          >
            {node.level > 0 ? <ChevronRight className="size-3 shrink-0 text-muted-foreground" /> : null}
            <span className="min-w-0 flex-1 truncate text-sm font-medium">{node.name}</span>
            <ExperienceStatusBadge status={node.status} />
            <span className="hidden text-[10px] uppercase tracking-wide text-muted-foreground sm:inline">
              {node.operationalState}
            </span>
            <span className="hidden text-[10px] tabular-nums text-muted-foreground md:inline">
              {node.availability}
            </span>
            {node.openAlerts > 0 ? (
              <span className="rounded-full bg-[var(--status-critical)]/20 px-1.5 py-0.5 text-[10px] font-medium text-[var(--status-critical)]">
                {node.openAlerts}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        {flat
          .filter((n) => n.level > 0)
          .slice(0, 4)
          .map((n) => (
            <div key={`meta-${n.id}`} className="rounded-lg bg-muted/10 px-2 py-1.5">
              <p className={TYPOGRAPHY.label}>{n.name}</p>
              <p>Missions {n.missionCount} · Recs {n.recommendationCount}</p>
            </div>
          ))}
      </div>
    </SectionShell>
  );
}

function flattenNodes(nodes: ExplorerNodeView[]): ExplorerNodeView[] {
  const result: ExplorerNodeView[] = [];
  function walk(node: ExplorerNodeView) {
    result.push(node);
    node.children?.forEach(walk);
  }
  nodes.forEach(walk);
  return result;
}
