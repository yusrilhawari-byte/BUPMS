import {
  DEFAULT_STATE_TRANSITIONS,
  TERMINAL_STATES,
} from "@/features/engineering-execution-runtime/constants/execution-runtime-config";
import {
  ExecutionState,
  type LifecycleTransition,
  type RuntimeLifecycle,
  type StateTransitionRule,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Returns allowed next states from current state. */
export function getAllowedTransitions(
  currentState: ExecutionState,
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): ExecutionState[] {
  if (TERMINAL_STATES.includes(currentState)) return [];
  return [...new Set(rules.filter((r) => r.from === currentState).map((r) => r.to))];
}

/** Validates whether a state transition is permitted. */
export function canTransition(
  from: ExecutionState,
  to: ExecutionState,
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): boolean {
  if (TERMINAL_STATES.includes(from)) return false;
  return rules.some((r) => r.from === from && r.to === to);
}

/** Resolves the trigger for a state transition. */
export function resolveTransitionTrigger(
  from: ExecutionState,
  to: ExecutionState,
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): string {
  const rule = rules.find((r) => r.from === from && r.to === to);
  return rule?.trigger ?? "unknown";
}

/** Creates an initial lifecycle record. */
export function createLifecycle(
  runtimeInstanceId: string,
  automationCode: string,
  initialState: ExecutionState = ExecutionState.CREATED,
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): RuntimeLifecycle {
  const now = new Date().toISOString();
  const transitions: LifecycleTransition[] = [
    {
      from: ExecutionState.CREATED,
      to: initialState,
      trigger: initialState === ExecutionState.CREATED ? "init" : "enqueue",
      timestamp: now,
    },
  ];

  if (initialState !== ExecutionState.CREATED) {
    transitions.unshift({
      from: ExecutionState.CREATED,
      to: ExecutionState.QUEUED,
      trigger: "enqueue",
      timestamp: now,
    });
  }

  return {
    runtimeInstanceId,
    automationCode,
    currentState: initialState,
    transitions,
    allowedTransitions: getAllowedTransitions(initialState, rules),
  };
}

/** Applies a state transition to a lifecycle record. */
export function applyTransition(
  lifecycle: RuntimeLifecycle,
  to: ExecutionState,
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): RuntimeLifecycle {
  if (!canTransition(lifecycle.currentState, to, rules)) {
    return lifecycle;
  }

  const transition: LifecycleTransition = {
    from: lifecycle.currentState,
    to,
    trigger: resolveTransitionTrigger(lifecycle.currentState, to, rules),
    timestamp: new Date().toISOString(),
  };

  return {
    ...lifecycle,
    currentState: to,
    transitions: [...lifecycle.transitions, transition],
    allowedTransitions: getAllowedTransitions(to, rules),
  };
}

/** Maps automation status to initial execution state. */
export function mapAutomationStatusToState(
  status: string,
  hasBlockingDependencies: boolean
): ExecutionState {
  if (hasBlockingDependencies) return ExecutionState.BLOCKED;

  switch (status) {
    case "IN_PROGRESS":
      return ExecutionState.RUNNING;
    case "COMPLETED":
      return ExecutionState.COMPLETED;
    case "FAILED":
      return ExecutionState.FAILED;
    case "REOPENED":
      return ExecutionState.REOPENED;
    case "SCHEDULED":
      return ExecutionState.ASSIGNED;
    default:
      return ExecutionState.QUEUED;
  }
}

/** Builds lifecycle records for all runtime instances. */
export function buildLifecycles(
  instances: { id: string; automationCode: string; state: ExecutionState }[],
  rules: StateTransitionRule[] = DEFAULT_STATE_TRANSITIONS
): RuntimeLifecycle[] {
  return instances.map((instance) => {
    const lifecycle = createLifecycle(instance.id, instance.automationCode, instance.state, rules);
    return {
      ...lifecycle,
      currentState: instance.state,
      allowedTransitions: getAllowedTransitions(instance.state, rules),
    };
  });
}

export const stateMachineEngine = {
  getAllowedTransitions,
  canTransition,
  resolveTrigger: resolveTransitionTrigger,
  createLifecycle,
  applyTransition,
  mapAutomationStatus: mapAutomationStatusToState,
  buildLifecycles,
};
