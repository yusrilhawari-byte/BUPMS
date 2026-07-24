"use client";

import { useMemo, useState } from "react";

import { getMasterDataStore } from "@/features/master-data/repositories/master-data-store";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import type { ListQuery } from "@/features/master-data/types";

export function useEquipmentSearch(initialQuery: ListQuery = {}) {
  const [query, setQuery] = useState<ListQuery>(initialQuery);

  const results = useMemo(
    () => equipmentService.listByHierarchy(query),
    [query]
  );

  return {
    query,
    setQuery,
    results,
    setSearch: (search: string) => setQuery((current) => ({ ...current, search, page: 1 })),
    setPlantFilter: (plantId: string) =>
      setQuery((current) => ({ ...current, plantId: plantId || undefined, page: 1 })),
    setPage: (page: number) => setQuery((current) => ({ ...current, page })),
  };
}

export function useGlobalMasterSearch() {
  const [term, setTerm] = useState("");
  const results = useMemo(
    () => (term.trim() ? equipmentService.globalSearch(term) : []),
    [term]
  );

  return { term, setTerm, results };
}

export function useMasterDataReference() {
  return useMemo(() => {
    const snapshot = getMasterDataStore().snapshot();
    return {
      plants: snapshot.plants,
      areas: snapshot.areas,
      departments: snapshot.departments,
      utilities: snapshot.utilities,
      systems: snapshot.systems,
      categories: snapshot.equipmentCategories,
      types: snapshot.equipmentTypes,
    };
  }, []);
}
