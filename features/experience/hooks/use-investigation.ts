"use client";

import { useExperience } from "@/features/experience/hooks/use-experience";
import { useInvestigationContext } from "@/features/experience/context/investigation-context";

export function useInvestigation() {
  return useInvestigationContext();
}

export function useExperiencePresentation() {
  const { presentation } = useExperience();
  return presentation;
}
