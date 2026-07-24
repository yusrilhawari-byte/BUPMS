export { validateWithSchema, type ValidationResult } from "./validate";
export {
  loginSchema,
  userSchema,
  profileSchema,
  passwordSchema,
  changePasswordSchema,
  accountSettingsSchema,
  updateUserSchema,
} from "@/features/auth/schemas";

import { validateWithSchema } from "./validate";
import {
  accountSettingsSchema,
  changePasswordSchema,
  loginSchema,
  profileSchema,
  userSchema,
} from "@/features/auth/schemas";

export const validateLogin = (input: unknown) => validateWithSchema(loginSchema, input);
export const validateUser = (input: unknown) => validateWithSchema(userSchema, input);
export const validateProfile = (input: unknown) => validateWithSchema(profileSchema, input);
export const validatePasswordChange = (input: unknown) =>
  validateWithSchema(changePasswordSchema, input);
export const validateAccountSettings = (input: unknown) =>
  validateWithSchema(accountSettingsSchema, input);
