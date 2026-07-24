"use client";

import { createContext, useContext } from "react";

import type { InvestigationContextValue } from "@/features/experience/types/investigation.types";

export const InvestigationContext = createContext<InvestigationContextValue | null>(null);

export function useInvestigationContext(): InvestigationContextValue {
  const ctx = useContext(InvestigationContext);
  if (!ctx) {
    throw new Error("useInvestigationContext must be used within InvestigationProvider");
  }
  return ctx;
}
