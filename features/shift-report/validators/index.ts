export { shiftReportBuildSchema } from "./validate";

import { shiftReportBuildSchema } from "./validate";

export function validateShiftReportBuild(input: unknown) {
  const result = shiftReportBuildSchema.safeParse(input);
  if (result.success) return { success: true as const, data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    errors[issue.path.join(".") || "form"] = issue.message;
  }
  return { success: false as const, errors };
}
