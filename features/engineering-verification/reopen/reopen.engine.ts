import { generateId } from "@/lib/core/utils/id";
import { DEFAULT_MAX_REOPEN_ATTEMPTS } from "@/features/engineering-verification/constants/verification-config";
import type {
  EngineeringVerification,
  ReopenPlan,
  RootCauseValidation,
  VerificationTemplate,
} from "@/features/engineering-verification/types/verification.types";

/** Builds required actions for reopen from root cause. */
function buildRequiredActions(
  verification: EngineeringVerification,
  rootCause?: RootCauseValidation
): string[] {
  const actions: string[] = [];

  if (rootCause && rootCause.status !== "VALIDATED") {
    actions.push(`Investigate root cause: ${rootCause.rootCause}`);
  }

  if (verification.complianceStatus === "NON_COMPLIANT") {
    actions.push("Address compliance gaps before re-verification");
  }

  if (verification.score < 50) {
    actions.push("Implement improvement actions to raise verification score");
  }

  actions.push("Re-run monitoring cycle and submit for re-verification");

  return actions;
}

/** Builds reopen plan for a failed verification. */
export function buildReopenPlan(
  verification: EngineeringVerification,
  template: VerificationTemplate,
  rootCause?: RootCauseValidation,
  currentAttempt: number = 0
): ReopenPlan | null {
  const needsReopen =
    verification.reopenRequired ||
    verification.status === "FAILED" ||
    verification.status === "REOPENED";

  if (!needsReopen && !template.reopenOnFailure) return null;

  const maxAttempts = template.maxReopenAttempts ?? DEFAULT_MAX_REOPEN_ATTEMPTS;
  const canReopen = currentAttempt < maxAttempts;

  if (!canReopen && verification.status !== "REOPENED") return null;

  const reason =
    verification.status === "FAILED"
      ? `Verification failed with score ${verification.score}`
      : rootCause?.rootCause ?? "Verification requires reopen";

  return {
    id: generateId(),
    verificationId: verification.id,
    verificationCode: verification.code,
    reason,
    requiredActions: buildRequiredActions(verification, rootCause),
    maxReopenAttempts: maxAttempts,
    currentAttempt,
    canReopen,
    scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

/** Builds reopen plans for all eligible verifications. */
export function buildReopenPlans(
  verifications: EngineeringVerification[],
  templates: VerificationTemplate[],
  rootCauses: RootCauseValidation[]
): ReopenPlan[] {
  const plans: ReopenPlan[] = [];

  for (const verification of verifications) {
    const template = templates.find((t) => t.code === verification.code);
    if (!template) continue;

    const rootCause = rootCauses.find((r) => r.verificationId === verification.id);
    const plan = buildReopenPlan(verification, template, rootCause);

    if (plan) plans.push(plan);
  }

  return plans;
}

/** Evaluates whether a verification can be reopened. */
export function canReopen(plan: ReopenPlan): boolean {
  return plan.canReopen && plan.currentAttempt < plan.maxReopenAttempts;
}

export const reopenEngine = {
  build: buildReopenPlan,
  buildAll: buildReopenPlans,
  canReopen,
};
