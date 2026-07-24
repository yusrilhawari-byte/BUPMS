"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { InvestigationContext } from "@/features/experience/context/investigation-context";
import { useWorkspaceContext } from "@/features/experience/context/workspace-context";
import { useExperienceWorkspace } from "@/features/experience/hooks/use-experience";
import type {
  InvestigationContextState,
  WorkspaceTabId,
} from "@/features/experience/types/investigation.types";

const DEFAULT_INVESTIGATION: InvestigationContextState = {
  plantId: "plant-a",
  plantLabel: "Plant A",
  areaId: null,
  areaLabel: "Steam Utility Area",
  equipmentId: null,
  equipmentLabel: null,
  missionId: null,
  missionLabel: null,
  shiftLabel: null,
  dateLabel: null,
  discipline: null,
  inspectionId: null,
  recommendationId: null,
  evidenceSelectionId: null,
  timelineSelectionId: null,
  currentView: null,
  currentWorkspace: "overview",
};

type InvestigationProviderProps = {
  children: ReactNode;
  initialState?: Partial<InvestigationContextState>;
};

export function InvestigationProvider({ children, initialState }: InvestigationProviderProps) {
  const workspace = useExperienceWorkspace();
  const workspaceMemory = useWorkspaceContext();
  const [state, setState] = useState<InvestigationContextState>({
    ...DEFAULT_INVESTIGATION,
    plantLabel: workspace.plantLabel,
    areaLabel: workspace.areaLabel,
    equipmentLabel: workspace.equipmentLabel,
    currentWorkspace: workspaceMemory.memory.activeTab,
    ...initialState,
  });

  useEffect(() => {
    if (!workspaceMemory.hydrated) return;
    const { lastEquipmentId, lastEquipmentLabel, activeTab } = workspaceMemory.memory;
    setState((current) => ({
      ...current,
      equipmentId: lastEquipmentId ?? current.equipmentId,
      equipmentLabel: lastEquipmentLabel ?? current.equipmentLabel,
      currentWorkspace: activeTab,
    }));
  }, [workspaceMemory.hydrated, workspaceMemory.memory.lastEquipmentId, workspaceMemory.memory.lastEquipmentLabel, workspaceMemory.memory.activeTab]);

  const setInvestigation = useCallback(
    (patch: Partial<InvestigationContextState>) => {
      setState((current) => ({ ...current, ...patch }));
      workspace.setWorkspace({
        plantLabel: patch.plantLabel ?? undefined,
        areaLabel: patch.areaLabel ?? undefined,
        equipmentLabel: patch.equipmentLabel ?? undefined,
        equipmentId: patch.equipmentId ?? undefined,
      });
    },
    [workspace]
  );

  const selectEquipment = useCallback(
    (equipmentId: string, equipmentLabel: string) => {
      setInvestigation({ equipmentId, equipmentLabel });
      workspaceMemory.rememberEquipment(equipmentId, equipmentLabel);
    },
    [setInvestigation, workspaceMemory]
  );

  const selectTimelineEvent = useCallback((eventId: string | null) => {
    setState((current) => ({ ...current, timelineSelectionId: eventId }));
  }, []);

  const selectEvidence = useCallback((evidenceId: string | null) => {
    setState((current) => ({ ...current, evidenceSelectionId: evidenceId }));
  }, []);

  const clearInvestigation = useCallback(() => {
    setState(DEFAULT_INVESTIGATION);
  }, []);

  const setCurrentView = useCallback((view: string | null) => {
    setState((current) => ({ ...current, currentView: view }));
  }, []);

  const setCurrentWorkspace = useCallback(
    (tab: WorkspaceTabId) => {
      workspaceMemory.setActiveTab(tab);
      setState((current) => ({ ...current, currentWorkspace: tab }));
    },
    [workspaceMemory]
  );

  const setActiveTab = setCurrentWorkspace;

  const value = useMemo(
    () => ({
      ...state,
      setInvestigation,
      selectEquipment,
      selectTimelineEvent,
      selectEvidence,
      clearInvestigation,
      setCurrentView,
      setCurrentWorkspace,
      workspaceMemory: workspaceMemory.memory,
      setActiveTab,
    }),
    [
      state,
      setInvestigation,
      selectEquipment,
      selectTimelineEvent,
      selectEvidence,
      clearInvestigation,
      setCurrentView,
      setCurrentWorkspace,
      workspaceMemory.memory,
      setActiveTab,
    ]
  );

  return <InvestigationContext.Provider value={value}>{children}</InvestigationContext.Provider>;
}
