"use client";

import type { HierarchyNode } from "@/features/engineering-variable-registry/types";
import { cn } from "@/lib/utils";

type EngineeringTreeProps = {
  nodes: HierarchyNode[];
  onSelect?: (node: HierarchyNode) => void;
  className?: string;
};

export function EngineeringTree({ nodes, onSelect, className }: EngineeringTreeProps) {
  return (
    <div className={cn("rounded-xl border border-border/60 bg-white p-4", className)}>
      <h3 className="mb-3 text-sm font-medium">Engineering Tree</h3>
      <ul className="space-y-1 text-sm">
        {nodes.map((node) => (
          <TreeNode key={node.id} node={node} depth={0} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}

function TreeNode({
  node,
  depth,
  onSelect,
}: {
  node: HierarchyNode;
  depth: number;
  onSelect?: (node: HierarchyNode) => void;
}) {
  return (
    <li>
      <button
        type="button"
        className="flex w-full items-center gap-2 rounded px-2 py-1 text-left hover:bg-muted/50"
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => onSelect?.(node)}
      >
        <span className="text-xs uppercase text-muted-foreground">{node.type}</span>
        <span className="font-medium">{node.label}</span>
        <span className="font-mono text-xs text-muted-foreground">{node.code}</span>
      </button>
      {node.children.length > 0 ? (
        <ul>
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} onSelect={onSelect} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
