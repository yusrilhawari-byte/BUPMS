"use client";

import { useEffect } from "react";

import {
  BOILER_QUICK_ACTIONS,
  WATER_TREATMENT_QUICK_ACTIONS,
} from "@/features/experience/components/executive/quick-action-bar";
import {
  EngineeringWorkspace,
  WORKSPACE_TABS,
} from "@/features/experience/components/workspace/engineering-workspace";
import { useExperiencePage } from "@/features/experience/hooks/use-experience-page";
import { useInvestigation } from "@/features/experience/hooks/use-investigation";
import type { InvestigationDiscipline } from "@/features/experience/types/investigation.types";
import { cn } from "@/lib/utils";

type BoilerExperienceChromeProps = {
  equipmentName?: string;
  discipline?: string | null;
  userName?: string;
  className?: string;
  children?: React.ReactNode;
};

function mapDiscipline(value: string | null | undefined): InvestigationDiscipline {
  if (value === "water-treatment") return "water-treatment";
  if (value === "feedwater") return "feedwater";
  if (value === "steam") return "steam";
  if (value === "combustion") return "combustion";
  if (value === "condensate") return "condensate";
  if (value === "utilities") return "utilities";
  return "steam";
}

/** APP-007 — Unified boiler/water experience via UniversalChrome + Engineering Workspace. */
export function BoilerExperienceChrome({
  discipline,
  userName,
  className,
  children,
}: BoilerExperienceChromeProps) {
  const investigation = useInvestigation();
  const quickActions =
    discipline === "water-treatment" ? WATER_TREATMENT_QUICK_ACTIONS : BOILER_QUICK_ACTIONS;

  useEffect(() => {
    investigation.setInvestigation({
      discipline: mapDiscipline(discipline),
      currentView: discipline ? `boiler-${discipline}` : "boiler",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sync discipline only
  }, [discipline]);

  const { page } = useExperiencePage({
    userName,
    quickActions,
    pageTitle: discipline === "water-treatment" ? "Water Treatment" : "Boiler House",
    pageDescription: "Investigate steam utility performance, health, and recommendations.",
    workspaceContent: (
      <EngineeringWorkspace tabs={[...WORKSPACE_TABS]}>{children}</EngineeringWorkspace>
    ),
  });

  return <div className={cn(className)}>{page}</div>;
}
