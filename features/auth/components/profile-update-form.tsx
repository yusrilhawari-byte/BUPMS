"use client";

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import type { UpdateProfileFormValues } from "@/features/auth/types";

type ProfileUpdateFormProps = {
  values: UpdateProfileFormValues;
  errors?: Partial<Record<keyof UpdateProfileFormValues, string>>;
  isSubmitting?: boolean;
  onChange: <K extends keyof UpdateProfileFormValues>(
    field: K,
    value: UpdateProfileFormValues[K]
  ) => void;
  onSubmit: () => void;
};

export function ProfileUpdateForm({
  values,
  errors = {},
  isSubmitting = false,
  onChange,
  onSubmit,
}: ProfileUpdateFormProps) {
  return (
    <form
      className="space-y-4 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h3 className="text-sm font-medium">Profile Update</h3>
      <InputField
        id="fullName"
        label="Full Name"
        value={values.fullName}
        onChange={(value) => onChange("fullName", value)}
        error={errors.fullName}
        required
      />
      <InputField
        id="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={(value) => onChange("email", value)}
        error={errors.email}
        required
      />
      <InputField
        id="avatarUrl"
        label="Avatar URL"
        value={values.avatarUrl ?? ""}
        onChange={(value) => onChange("avatarUrl", value)}
        error={errors.avatarUrl}
      />
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Update Profile"}
        </Button>
      </div>
    </form>
  );
}
