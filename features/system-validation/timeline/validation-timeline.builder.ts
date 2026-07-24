import type { ModuleValidation, ValidationTimelineEntry } from "@/features/system-validation/types";
import { generateId } from "@/lib/core/utils/id";
import { nowIso } from "@/features/system-validation/utils";

export function buildValidationTimeline(
  modules: ModuleValidation[]
): ValidationTimelineEntry[] {
  return modules.map((mod) => ({
    id: generateId("vtimeline"),
    moduleName: mod.moduleName,
    status: mod.status,
    score: mod.score,
    timestamp: nowIso(),
    message:
      mod.errors[0] ??
      mod.warnings[0] ??
      `${mod.moduleName} validated at ${mod.score}%`,
  }));
}
