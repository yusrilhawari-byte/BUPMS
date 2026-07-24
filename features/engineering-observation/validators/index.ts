export { validateWithSchema } from "./validate";
export type { ValidationResult } from "./validate";

import { validateWithSchema } from "./validate";
import {
  createObservationSchema,
  rejectObservationSchema,
  updateObservationSchema,
} from "@/features/engineering-observation/schemas";

export function validateCreateObservation(input: unknown) {
  return validateWithSchema(createObservationSchema, input);
}

export function validateUpdateObservation(input: unknown) {
  return validateWithSchema(updateObservationSchema, input);
}

export function validateRejectObservation(input: unknown) {
  return validateWithSchema(rejectObservationSchema, input);
}
