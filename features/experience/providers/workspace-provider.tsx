"use client";

import { useMemo, type ReactNode } from "react";

import { WorkspaceContext } from "@/features/experience/context/workspace-context";
import { useWorkspaceMemory } from "@/features/experience/hooks/use-workspace-memory";

type WorkspaceProviderProps = {
  children: ReactNode;
};

/** APP-007 Part 2 + 14 — Workspace state with persisted memory. */
export function WorkspaceProvider({ children }: WorkspaceProviderProps) {
  const workspace = useWorkspaceMemory();

  const value = useMemo(
    () => ({
      memory: workspace.memory,
      hydrated: workspace.hydrated,
      setActiveTab: workspace.setActiveTab,
      rememberEquipment: workspace.rememberEquipment,
      rememberRoute: workspace.rememberRoute,
      setScrollPosition: workspace.setScrollPosition,
      toggleSection: workspace.toggleSection,
    }),
    [workspace]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}
