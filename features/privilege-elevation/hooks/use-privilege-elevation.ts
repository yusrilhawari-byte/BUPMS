"use client";

import { useContext } from "react";

import { PrivilegeElevationContext } from "@/features/privilege-elevation/context/privilege-elevation-context";

export function usePrivilegeElevation() {
  const context = useContext(PrivilegeElevationContext);
  if (!context) {
    throw new Error("usePrivilegeElevation must be used within PrivilegeElevationProvider.");
  }
  return context;
}
