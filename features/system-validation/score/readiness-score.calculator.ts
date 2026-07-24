import { READINESS_THRESHOLDS } from "@/features/system-validation/constants";
import type {
  ModuleValidation,
  OverallReadinessStatus,
} from "@/features/system-validation/types";

export function calculateModuleScores(
  modules: ModuleValidation[]
): Record<string, number> {
  const scores: Record<string, number> = {};
  for (const mod of modules) {
    scores[mod.moduleName] = mod.score;
  }
  return scores;
}

export function calculateOverallScore(modules: ModuleValidation[]): number {
  if (modules.length === 0) return 0;
  const total = modules.reduce((sum, mod) => sum + mod.score, 0);
  return Math.round(total / modules.length);
}

export function resolveOverallStatus(
  overallScore: number,
  failedModules: string[],
  errors: string[]
): OverallReadinessStatus {
  if (
    overallScore >= READINESS_THRESHOLDS.productionReady &&
    failedModules.length === 0 &&
    errors.length === 0
  ) {
    return "PRODUCTION READY";
  }
  if (overallScore >= READINESS_THRESHOLDS.ready && failedModules.length === 0) {
    return "READY";
  }
  if (overallScore >= READINESS_THRESHOLDS.partiallyReady) {
    return "PARTIALLY READY";
  }
  return "NOT READY";
}

export function calculateScore(modules: ModuleValidation[]): {
  overallScore: number;
  moduleScores: Record<string, number>;
  overallStatus: OverallReadinessStatus;
  failedModules: string[];
} {
  const moduleScores = calculateModuleScores(modules);
  const overallScore = calculateOverallScore(modules);
  const failedModules = modules.filter((m) => m.status === "fail").map((m) => m.moduleName);
  const errors = modules.flatMap((m) => m.errors);
  const overallStatus = resolveOverallStatus(overallScore, failedModules, errors);

  return { overallScore, moduleScores, overallStatus, failedModules };
}
