"use client";

import { useCallback, useEffect, useState } from "react";

import {
  readWorkspaceMemory,
  writeWorkspaceMemory,
  type PersistedWorkspaceMemory,
} from "@/features/experience/lib/workspace-memory-storage";
import type { WorkspaceTabId } from "@/features/experience/types/investigation.types";

/** APP-007 Part 14 — Restore last workspace, tab, and equipment on load. */
export function useWorkspaceMemory() {
  const [memory, setMemory] = useState<PersistedWorkspaceMemory>(() => readWorkspaceMemory());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setMemory(readWorkspaceMemory());
    setHydrated(true);
  }, []);

  const persist = useCallback((patch: Partial<PersistedWorkspaceMemory>) => {
    setMemory((current) => {
      const next = { ...current, ...patch };
      writeWorkspaceMemory(next);
      return next;
    });
  }, []);

  const setActiveTab = useCallback(
    (tab: WorkspaceTabId) => persist({ activeTab: tab }),
    [persist]
  );

  const rememberEquipment = useCallback(
    (equipmentId: string, equipmentLabel: string) =>
      persist({ lastEquipmentId: equipmentId, lastEquipmentLabel: equipmentLabel }),
    [persist]
  );

  const rememberRoute = useCallback((route: string) => persist({ lastRoute: route }), [persist]);

  const setScrollPosition = useCallback(
    (key: string, position: number) =>
      persist({ scrollPositions: { ...memory.scrollPositions, [key]: position } }),
    [memory.scrollPositions, persist]
  );

  const toggleSection = useCallback(
    (sectionId: string) => {
      const expanded = memory.expandedSections.includes(sectionId)
        ? memory.expandedSections.filter((id) => id !== sectionId)
        : [...memory.expandedSections, sectionId];
      persist({ expandedSections: expanded });
    },
    [memory.expandedSections, persist]
  );

  return {
    memory,
    hydrated,
    setActiveTab,
    rememberEquipment,
    rememberRoute,
    setScrollPosition,
    toggleSection,
    persist,
  };
}
