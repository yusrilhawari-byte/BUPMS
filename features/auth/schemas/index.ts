import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Username or email is required.")
    .max(120, "Identifier is too long."),
  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Password is too long."),
  rememberMe: z.boolean().default(false),
  loginMode: z.enum(["username", "email"]).default("username"),
});

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(128, "Password is too long.")
  .regex(/[A-Za-z]/, "Password must contain at least one letter.")
  .regex(/[0-9]/, "Password must contain at least one number.");

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const userSchema = z.object({
  employeeId: z.string().min(1, "Employee ID is required.").max(32),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(32)
    .regex(/^[a-zA-Z0-9._-]+$/, "Username contains invalid characters."),
  fullName: z.string().min(1, "Full name is required.").max(120),
  email: z.string().email("Invalid email address."),
  password: passwordSchema,
  roleId: z.string().min(1, "Role is required."),
  departmentId: z.string().min(1, "Department is required."),
  plantId: z.string().min(1, "Plant is required."),
  areaId: z.string().min(1, "Area is required."),
  shiftId: z.string().min(1, "Shift is required."),
  status: z.enum(["active", "inactive", "deactivated"]),
});

export const updateUserSchema = userSchema
  .omit({ password: true })
  .partial()
  .extend({
    userId: z.string().min(1),
  });

export const profileSchema = z.object({
  fullName: z.string().min(1, "Full name is required.").max(120),
  email: z.string().email("Invalid email address."),
  avatarUrl: z.string().url("Invalid avatar URL.").optional().or(z.literal("")),
});

export const accountSettingsSchema = z.object({
  language: z.string().min(2).max(10),
  timezone: z.string().min(1).max(64),
  theme: z.enum(["light", "dark", "system"]),
  notifications: z.object({
    email: z.boolean(),
    inApp: z.boolean(),
    shiftHandover: z.boolean(),
  }),
});

export type LoginSchemaInput = z.infer<typeof loginSchema>;
export type UserSchemaInput = z.infer<typeof userSchema>;
export type ProfileSchemaInput = z.infer<typeof profileSchema>;
export type ChangePasswordSchemaInput = z.infer<typeof changePasswordSchema>;
export type AccountSettingsSchemaInput = z.infer<typeof accountSettingsSchema>;
