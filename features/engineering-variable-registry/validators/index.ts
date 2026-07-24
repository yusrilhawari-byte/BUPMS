export { validateWithSchema, type ValidationResult } from "./validate";
export { engineeringVariableSchema } from "@/features/engineering-variable-registry/schemas";

import { engineeringVariableSchema } from "@/features/engineering-variable-registry/schemas";
import { validateWithSchema } from "./validate";

export const validateEngineeringVariable = (input: unknown) =>
  validateWithSchema(engineeringVariableSchema, input);
