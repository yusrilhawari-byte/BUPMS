export { validateWithSchema } from "./validate";
export type { ValidationResult } from "./validate";

import { validateWithSchema } from "./validate";
import { createExecutionSchema } from "@/features/engineering-execution/schemas";

export function validateCreateExecution(input: unknown) {
  return validateWithSchema(createExecutionSchema, input);
}
