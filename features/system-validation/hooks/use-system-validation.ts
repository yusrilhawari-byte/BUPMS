"use client";

import { useMemo } from "react";

import { systemValidationService } from "@/features/system-validation/services";
import type { ValidationQuery } from "@/features/system-validation/types";

export function useSystemValidation(query: ValidationQuery = {}, refreshKey?: string | number) {
  const reports = useMemo(
    () => systemValidationService.listReports(query),
    [query.status, refreshKey]
  );

  const latest = reports[0] ?? null;

  return { reports, latest };
}
