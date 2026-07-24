export { validateWithSchema } from "./validate";
export type { ValidationResult } from "./validate";

import { validateWithSchema } from "./validate";
import { createSnapshotSchema, completeSnapshotSchema } from "@/features/engineering-snapshot/schemas";

export function validateCreateSnapshot(input: unknown) {
  return validateWithSchema(createSnapshotSchema, input);
}

export function validateCompleteSnapshot(input: unknown) {
  return validateWithSchema(completeSnapshotSchema, input);
}
