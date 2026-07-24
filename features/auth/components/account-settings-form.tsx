"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { InputField } from "@/components/ui/input-field";
import { Label } from "@/components/ui/label";
import type { AccountSettingsFormValues } from "@/features/auth/types";

type AccountSettingsFormProps = {
  values: AccountSettingsFormValues;
  onChange: <K extends keyof AccountSettingsFormValues>(
    field: K,
    value: AccountSettingsFormValues[K]
  ) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
};

export function AccountSettingsForm({
  values,
  onChange,
  onSubmit,
  isSubmitting = false,
}: AccountSettingsFormProps) {
  return (
    <form
      className="space-y-6 rounded-xl border border-border/60 bg-white p-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <section className="space-y-4">
        <h3 className="text-sm font-medium">Regional Preferences</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            id="language"
            label="Language"
            value={values.language}
            onChange={(value) => onChange("language", value)}
          />
          <InputField
            id="timezone"
            label="Timezone"
            value={values.timezone}
            onChange={(value) => onChange("timezone", value)}
          />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-medium">Appearance</h3>
        <div className="space-y-2">
          <Label htmlFor="theme">Theme</Label>
          <select
            id="theme"
            value={values.theme}
            onChange={(event) =>
              onChange("theme", event.target.value as AccountSettingsFormValues["theme"])
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-medium">Notifications</h3>
        <div className="space-y-3">
          <NotificationToggle
            id="email"
            label="Email notifications"
            checked={values.notifications.email}
            onChange={(checked) =>
              onChange("notifications", { ...values.notifications, email: checked })
            }
          />
          <NotificationToggle
            id="inApp"
            label="In-app notifications"
            checked={values.notifications.inApp}
            onChange={(checked) =>
              onChange("notifications", { ...values.notifications, inApp: checked })
            }
          />
          <NotificationToggle
            id="shiftHandover"
            label="Shift handover alerts"
            checked={values.notifications.shiftHandover}
            onChange={(checked) =>
              onChange("notifications", { ...values.notifications, shiftHandover: checked })
            }
          />
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save Settings"}
        </Button>
      </div>
    </form>
  );
}

function NotificationToggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onChange(value === true)}
      />
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
    </div>
  );
}
