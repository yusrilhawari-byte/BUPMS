import type { ObservationSession } from "@/features/engineering-observation/types";

let activeSessionId: string | null = null;

export function getActiveObservationSessionId(): string | null {
  return activeSessionId;
}

export function setActiveObservationSessionId(sessionId: string | null): void {
  activeSessionId = sessionId;
}

export type ObservationRuntimeContext = {
  activeSessionId: string | null;
  lastCommittedObservationId: string | null;
};

let runtime: ObservationRuntimeContext = {
  activeSessionId: null,
  lastCommittedObservationId: null,
};

export function getObservationRuntime(): ObservationRuntimeContext {
  return { ...runtime };
}

export function updateObservationRuntime(
  patch: Partial<ObservationRuntimeContext>
): ObservationRuntimeContext {
  runtime = { ...runtime, ...patch };
  if (patch.activeSessionId !== undefined) {
    activeSessionId = patch.activeSessionId;
  }
  return getObservationRuntime();
}

export function touchSession(session: ObservationSession): void {
  updateObservationRuntime({ activeSessionId: session.id });
}
