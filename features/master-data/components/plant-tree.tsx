"use client";

import type { HierarchyNode } from "@/features/master-data/types";
import { HierarchyExplorer } from "@/features/master-data/components/hierarchy-explorer";
import { cn } from "@/lib/utils";

type PlantTreeProps = {
  nodes: HierarchyNode[];
  className?: string;
};

/** Simplified plant-centric tree (Company → Plant → Area branches). */
export function PlantTree({ nodes, className }: PlantTreeProps) {
  const plantNodes = nodes.flatMap((company) => company.children);

  return (
    <div className={cn("rounded-xl border border-border/60 bg-white", className)}>
      <div className="border-b border-border/60 px-4 py-3">
        <h3 className="text-sm font-medium">Plant Tree</h3>
      </div>
      <div className="p-2">
        <HierarchyExplorer
          nodes={plantNodes.map((plant) => ({
            ...plant,
            children: plant.children,
          }))}
        />
      </div>
    </div>
  );
}
