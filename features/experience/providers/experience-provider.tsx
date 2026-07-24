"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { EXPERIENCE_THEME } from "@/features/experience/constants/design-tokens";
import { ExperienceContext } from "@/features/experience/context/experience-context";
import { useResponsiveBreakpoint } from "@/features/experience/hooks/use-responsive";
import type {
  ExperienceLayoutVariant,
  WorkspacePresentationContext,
} from "@/features/experience/types";

type ExperienceProviderProps = {
  children: ReactNode;
  layoutVariant?: ExperienceLayoutVariant;
  initialWorkspace?: Partial<WorkspacePresentationContext>;
};

const DEFAULT_WORKSPACE: WorkspacePresentationContext = {
  plantLabel: "Plant A",
  areaLabel: null,
  equipmentId: null,
  equipmentLabel: null,
};

export function ExperienceProvider({
  children,
  layoutVariant = "default",
  initialWorkspace,
}: ExperienceProviderProps) {
  const responsive = useResponsiveBreakpoint();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [workspaceState, setWorkspaceState] = useState<WorkspacePresentationContext>({
    ...DEFAULT_WORKSPACE,
    ...initialWorkspace,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const setWorkspace = useCallback((patch: Partial<WorkspacePresentationContext>) => {
    setWorkspaceState((current) => ({ ...current, ...patch }));
  }, []);

  const value = useMemo(
    () => ({
      theme: { themeId: EXPERIENCE_THEME.id },
      workspace: {
        ...workspaceState,
        setWorkspace,
      },
      responsive,
      layout: {
        variant: layoutVariant,
        sidebarOpen,
        setSidebarOpen,
      },
      presentation: {
        reducedMotion,
      },
    }),
    [layoutVariant, reducedMotion, responsive, setWorkspace, sidebarOpen, workspaceState]
  );

  return (
    <ExperienceContext.Provider value={value}>
      <div className="min-h-svh bg-background text-foreground" data-theme={EXPERIENCE_THEME.id}>
        {children}
      </div>
    </ExperienceContext.Provider>
  );
}
