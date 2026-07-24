export { validateWithSchema } from "./validate";
export type { ValidationResult } from "./validate";
export { validateInspectionRouteIntegrity } from "./route-integrity";

import { validateWithSchema } from "./validate";
import {
  generateMissionSchema,
  inspectionValueSchema,
  skipItemSchema,
} from "@/features/production-logsheet/schemas";

export function validateGenerateMission(input: unknown) {
  return validateWithSchema(generateMissionSchema, input);
}

export function validateInspectionValue(input: unknown) {
  return validateWithSchema(inspectionValueSchema, input);
}

export function validateSkipItem(input: unknown) {
  return validateWithSchema(skipItemSchema, input);
}
