"use client";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import type { ChangePasswordFormValues } from "@/features/auth/types";

type ChangePasswordFormProps = {
  values: ChangePasswordFormValues;
  errors?: Partial<Record<keyof ChangePasswordFormValues, string>>;
  isSubmitting?: boolean;
  onChange: <K extends keyof ChangePasswordFormValues>(
    field: K,
    value: ChangePasswordFormValues[K]
  ) => void;
  onSubmit: () => void;
};

export function ChangePasswordForm({
  values,
  errors = {},
  isSubmitting = false,
  onChange,
  onSubmit,
}: ChangePasswordFormProps) {
  return (
    <form
      className="space-y-4 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h3 className="text-sm font-medium">Change Password</h3>
      <InputField
        id="currentPassword"
        label="Current Password"
        type="password"
        value={values.currentPassword}
        onChange={(value) => onChange("currentPassword", value)}
        error={errors.currentPassword}
        required
      />
      <InputField
        id="newPassword"
        label="New Password"
        type="password"
        value={values.newPassword}
        onChange={(value) => onChange("newPassword", value)}
        error={errors.newPassword}
        required
      />
      <InputField
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        value={values.confirmPassword}
        onChange={(value) => onChange("confirmPassword", value)}
        error={errors.confirmPassword}
        required
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating…" : "Change Password"}
        </Button>
      </div>
    </form>
  );
}
