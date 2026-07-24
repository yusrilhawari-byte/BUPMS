import type { WorkspaceMemory } from "@/features/experience/types/investigation.types";

const STORAGE_KEY = "bupms-workspace-memory-v1";

export type PersistedWorkspaceMemory = WorkspaceMemory & {
  lastEquipmentId: string | null;
  lastEquipmentLabel: string | null;
  lastRoute: string | null;
};

const DEFAULT: PersistedWorkspaceMemory = {
  activeTab: "overview",
  scrollPositions: {},
  expandedSections: [],
  lastEquipmentId: null,
  lastEquipmentLabel: null,
  lastRoute: null,
};

export function readWorkspaceMemory(): PersistedWorkspaceMemory {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT;
  }
}

export function writeWorkspaceMemory(memory: PersistedWorkspaceMemory): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  } catch {
    /* ignore quota errors */
  }
}
