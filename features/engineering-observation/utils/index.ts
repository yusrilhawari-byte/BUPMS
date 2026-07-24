import { PIPELINE_ELIGIBLE_STATUS } from "@/features/engineering-observation/constants";
import type { EngineeringObservation, ObservationStatus } from "@/features/engineering-observation/types";

export function isPipelineEligible(observation: EngineeringObservation): boolean {
  return observation.status === PIPELINE_ELIGIBLE_STATUS;
}

export function isImmutableStatus(status: ObservationStatus): boolean {
  return status === "committed" || status === "archived";
}

export function nowIso(): string {
  return new Date().toISOString();
}

export * from "./observation-validation";
