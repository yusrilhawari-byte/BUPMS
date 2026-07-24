import type { EscalationPlan, EscalationTier } from "@/features/engineering-automation/types/automation.types";
import {
  DEFAULT_MAX_RETRY_ATTEMPTS,
  DEFAULT_RETRY_BACKOFF_HOURS,
} from "@/features/engineering-execution-runtime/constants/execution-runtime-config";
import type { RetryPlan } from "@/features/engineering-execution-runtime/types/execution-runtime.types";
import type { RuntimeTemplate } from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Extracts escalation chain from escalation plan tiers. */
function extractEscalationChain(escalation: EscalationPlan | undefined): EscalationTier[] {
  if (!escalation) return ["REMINDER", "ESCALATION", "CRITICAL"];
  return escalation.tiers.map((t) => t.tier);
}

/** Computes next retry timestamp based on backoff. */
function computeNextRetryAt(backoffHours: number, attempt: number): string {
  const delay = backoffHours * attempt * 60 * 60 * 1000;
  return new Date(Date.now() + delay).toISOString();
}

/** Builds retry plan for a runtime instance. */
export function buildRetryPlan(
  runtimeInstanceId: string,
  automationCode: string,
  template: RuntimeTemplate,
  escalation: EscalationPlan | undefined,
  currentAttempt: number = 0
): RetryPlan {
  const maxAttempts = template.maxRetryAttempts ?? DEFAULT_MAX_RETRY_ATTEMPTS;
  const backoffHours = template.retryBackoffHours ?? DEFAULT_RETRY_BACKOFF_HOURS;
  const canRetry = currentAttempt < maxAttempts;

  return {
    runtimeInstanceId,
    automationCode,
    maxAttempts,
    currentAttempt,
    backoffHours,
    escalationChain: extractEscalationChain(escalation),
    nextRetryAt: canRetry ? computeNextRetryAt(backoffHours, currentAttempt + 1) : undefined,
    canRetry,
  };
}

/** Builds retry plans for all runtime instances. */
export function buildRetryPlans(
  pairs: {
    runtimeInstanceId: string;
    automationCode: string;
    template: RuntimeTemplate;
    escalation: EscalationPlan | undefined;
    retryCount: number;
  }[]
): RetryPlan[] {
  return pairs.map((pair) =>
    buildRetryPlan(
      pair.runtimeInstanceId,
      pair.automationCode,
      pair.template,
      pair.escalation,
      pair.retryCount
    )
  );
}

/** Returns the next escalation tier in the chain. */
export function getNextEscalationInChain(
  chain: EscalationTier[],
  current: EscalationTier
): EscalationTier | null {
  const index = chain.indexOf(current);
  if (index < 0 || index >= chain.length - 1) return null;
  return chain[index + 1];
}

/** Evaluates whether retry should be attempted. */
export function shouldRetry(plan: RetryPlan): boolean {
  return plan.canRetry && plan.currentAttempt < plan.maxAttempts;
}

export const retryEngine = {
  build: buildRetryPlan,
  buildAll: buildRetryPlans,
  getNextEscalation: getNextEscalationInChain,
  shouldRetry,
};
