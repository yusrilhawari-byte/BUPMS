"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

import type { HierarchyNode } from "@/features/master-data/types";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { cn } from "@/lib/utils";

type HierarchyExplorerProps = {
  nodes: HierarchyNode[];
  onSelect?: (node: HierarchyNode) => void;
  className?: string;
};

export function HierarchyExplorer({ nodes, onSelect, className }: HierarchyExplorerProps) {
  return (
    <div className={cn("rounded-xl border border-border/60 bg-white p-4", className)}>
      <h3 className="mb-3 text-sm font-medium text-foreground">Hierarchy Explorer</h3>
      <ul className="space-y-1">
        {nodes.map((node) => (
          <HierarchyNodeItem key={node.id} node={node} depth={0} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}

function HierarchyNodeItem({
  node,
  depth,
  onSelect,
}: {
  node: HierarchyNode;
  depth: number;
  onSelect?: (node: HierarchyNode) => void;
}) {
  const [expanded, setExpanded] = useState(depth < 2);
  const hasChildren = node.children.length > 0;

  return (
    <li>
      <button
        type="button"
        className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted/50"
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => {
          if (hasChildren) setExpanded((current) => !current);
          onSelect?.(node);
        }}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
          )
        ) : (
          <span className="size-3.5 shrink-0" />
        )}
        <span className="font-medium">{node.label}</span>
        <span className="text-xs text-muted-foreground">{node.code}</span>
        <StatusBadge status={node.status} className="ml-auto" />
      </button>
      {expanded && hasChildren ? (
        <ul>
          {node.children.map((child) => (
            <HierarchyNodeItem key={child.id} node={child} depth={depth + 1} onSelect={onSelect} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
