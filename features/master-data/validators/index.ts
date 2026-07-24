export { validateWithSchema, type ValidationResult } from "./validate";
export {
  plantSchema,
  areaSchema,
  utilitySchema,
  equipmentSchema,
  masterRecordSchema,
} from "@/features/master-data/schemas";

import { validateWithSchema } from "./validate";
import {
  areaSchema,
  equipmentSchema,
  plantSchema,
  utilitySchema,
} from "@/features/master-data/schemas";

export const validatePlant = (input: unknown) => validateWithSchema(plantSchema, input);
export const validateArea = (input: unknown) => validateWithSchema(areaSchema, input);
export const validateUtility = (input: unknown) => validateWithSchema(utilitySchema, input);
export const validateEquipment = (input: unknown) => validateWithSchema(equipmentSchema, input);
