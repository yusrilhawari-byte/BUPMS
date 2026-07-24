"use client";

import { createContext, useContext } from "react";

import type { PersistedWorkspaceMemory } from "@/features/experience/lib/workspace-memory-storage";
import type { WorkspaceTabId } from "@/features/experience/types/investigation.types";

export type WorkspaceContextValue = {
  memory: PersistedWorkspaceMemory;
  hydrated: boolean;
  setActiveTab: (tab: WorkspaceTabId) => void;
  rememberEquipment: (equipmentId: string, equipmentLabel: string) => void;
  rememberRoute: (route: string) => void;
  setScrollPosition: (key: string, position: number) => void;
  toggleSection: (sectionId: string) => void;
};

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function useWorkspaceContext() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspaceContext must be used within WorkspaceProvider");
  return ctx;
}
