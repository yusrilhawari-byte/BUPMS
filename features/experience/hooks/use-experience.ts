"use client";

import { useContext } from "react";

import { ExperienceContext } from "@/features/experience/context/experience-context";

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used within ExperienceProvider.");
  }
  return context;
}

export function useExperienceLayout() {
  return useExperience().layout;
}

export function useExperienceTheme() {
  return useExperience().theme;
}

export function useExperienceWorkspace() {
  return useExperience().workspace;
}

export function useExperienceResponsive() {
  return useExperience().responsive;
}
