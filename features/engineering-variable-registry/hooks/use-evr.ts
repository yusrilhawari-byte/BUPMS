"use client";

import { useMemo, useState } from "react";

import { buildEngineeringTree } from "@/features/engineering-variable-registry/builders";
import { engineeringVariableService } from "@/features/engineering-variable-registry/services";
import type { VariableListQuery } from "@/features/engineering-variable-registry/types";

export function useVariableSearch(initialQuery: VariableListQuery = {}) {
  const [query, setQuery] = useState<VariableListQuery>(initialQuery);

  const results = useMemo(() => engineeringVariableService.list(query), [query]);

  return {
    query,
    results,
    setSearch: (search: string) => setQuery((current) => ({ ...current, search, page: 1 })),
    setEquipmentFilter: (equipmentId: string) =>
      setQuery((current) => ({ ...current, equipmentId: equipmentId || undefined, page: 1 })),
    setCategoryFilter: (category: VariableListQuery["category"]) =>
      setQuery((current) => ({ ...current, category, page: 1 })),
    setDataTypeFilter: (dataType: VariableListQuery["dataType"]) =>
      setQuery((current) => ({ ...current, dataType, page: 1 })),
    setPage: (page: number) => setQuery((current) => ({ ...current, page })),
  };
}

export function useGlobalVariableSearch() {
  const [term, setTerm] = useState("");
  const results = useMemo(
    () => (term.trim() ? engineeringVariableService.globalSearch(term) : []),
    [term]
  );
  return { term, setTerm, results };
}

export function useEngineeringTree() {
  return useMemo(() => buildEngineeringTree(), []);
}
