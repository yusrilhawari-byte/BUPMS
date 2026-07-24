export { rejectInputSchema, approveInputSchema } from "./validate";

import { approveInputSchema, rejectInputSchema } from "./validate";

export function validateRejectInput(input: unknown) {
  const result = rejectInputSchema.safeParse(input);
  if (result.success) return { success: true as const, data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    errors[issue.path.join(".") || "form"] = issue.message;
  }
  return { success: false as const, errors };
}

export function validateApproveInput(input: unknown) {
  const result = approveInputSchema.safeParse(input);
  if (result.success) return { success: true as const, data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    errors[issue.path.join(".") || "form"] = issue.message;
  }
  return { success: false as const, errors };
}
