"use client";

import { useRouter } from "next/navigation";

import { InputField } from "@/components/ui/input-field";
import { EngineeringTree } from "@/features/engineering-variable-registry/components/engineering-tree";
import { buildEngineeringTree } from "@/features/engineering-variable-registry/builders";
import { EVR_ROUTES } from "@/features/engineering-variable-registry/constants";
import type { HierarchyNode } from "@/features/engineering-variable-registry/types";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services";
import { useMemo, useState } from "react";

type EquipmentVariableExplorerProps = {
  equipmentId?: string;
};

export function EquipmentVariableExplorer({ equipmentId }: EquipmentVariableExplorerProps) {
  const router = useRouter();
  const [filter, setFilter] = useState(equipmentId ?? "");
  const tree = useMemo(() => buildEngineeringTree(), []);

  const variables = useMemo(() => {
    if (!filter) return [];
    return engineeringVariableService.findByEquipment(filter, { pageSize: 100 }).items;
  }, [filter]);

  function handleSelect(node: HierarchyNode) {
    if (node.type === "variable") {
      router.push(EVR_ROUTES.detail(node.id));
    }
    if (node.type === "equipment") {
      setFilter(node.id);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <EngineeringTree nodes={tree} onSelect={handleSelect} />
      <div className="rounded-xl border border-border/60 bg-white p-4">
        <InputField
          id="equipmentFilter"
          label="Equipment Filter"
          placeholder="Select equipment from tree…"
          value={filter}
          onChange={setFilter}
        />
        <ul className="mt-4 max-h-80 space-y-2 overflow-y-auto text-sm">
          {variables.map((variable) => (
            <li key={variable.id}>
              <button
                type="button"
                className="w-full rounded px-2 py-1.5 text-left hover:bg-muted/50"
                onClick={() => router.push(EVR_ROUTES.detail(variable.id))}
              >
                <span className="font-medium">{variable.name}</span>
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  {variable.code}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
