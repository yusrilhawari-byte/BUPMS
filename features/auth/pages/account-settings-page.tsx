"use client";

import { useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { AccountSettingsForm } from "@/features/auth/components/account-settings-form";
import { ChangePasswordForm } from "@/features/auth/components/change-password-form";
import { ProfileUpdateForm } from "@/features/auth/components/profile-update-form";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { setUserPreferences } from "@/features/auth/builders/auth-user-builder";
import { useUser } from "@/features/auth/hooks/use-user";
import { userService } from "@/features/auth/services/user-service";
import type {
  AccountSettingsFormValues,
  ChangePasswordFormValues,
  UpdateProfileFormValues,
} from "@/features/auth/types";
import { validateAccountSettings, validatePasswordChange, validateProfile } from "@/features/auth/validators";
import { getIdentityStore } from "@/features/identity/repository/identity-store";

export function AccountSettingsPage() {
  const { user, isLoading } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [settingsValues, setSettingsValues] = useState<AccountSettingsFormValues | null>(null);
  const [profileValues, setProfileValues] = useState<UpdateProfileFormValues | null>(null);
  const [passwordValues, setPasswordValues] = useState<ChangePasswordFormValues>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [profileErrors, setProfileErrors] = useState<Partial<Record<keyof UpdateProfileFormValues, string>>>({});
  const [passwordErrors, setPasswordErrors] = useState<Partial<Record<keyof ChangePasswordFormValues, string>>>({});

  const formSettings = settingsValues ?? user?.preferences ?? null;
  const formProfile =
    profileValues ??
    (user
      ? { fullName: user.fullName, email: user.email, avatarUrl: user.avatarUrl }
      : null);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.settingsRead}>
      {isLoading || !user || !formSettings || !formProfile ? (
        <LoadingState label="Loading account settings…" />
      ) : (
        <AppShell
          title="Account Settings"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto flex max-w-2xl flex-col gap-6">
            <ProfileUpdateForm
              values={formProfile}
              errors={profileErrors}
              isSubmitting={isSubmitting}
              onChange={(field, value) =>
                setProfileValues((current) => ({
                  ...(current ?? formProfile),
                  [field]: value,
                }))
              }
              onSubmit={() => {
                const validation = validateProfile(formProfile);
                if (!validation.success) {
                  setProfileErrors(validation.errors as Partial<Record<keyof UpdateProfileFormValues, string>>);
                  return;
                }
                setIsSubmitting(true);
                userService.updateUser(user.id, {
                  fullName: formProfile.fullName,
                  email: formProfile.email,
                });
                setIsSubmitting(false);
              }}
            />

            <ChangePasswordForm
              values={passwordValues}
              errors={passwordErrors}
              isSubmitting={isSubmitting}
              onChange={(field, value) =>
                setPasswordValues((current) => ({ ...current, [field]: value }))
              }
              onSubmit={() => {
                const validation = validatePasswordChange(passwordValues);
                if (!validation.success) {
                  setPasswordErrors(
                    validation.errors as Partial<Record<keyof ChangePasswordFormValues, string>>
                  );
                  return;
                }

                const store = getIdentityStore();
                const record = store.users.findById(user.id);
                if (!record || record.password !== passwordValues.currentPassword) {
                  setPasswordErrors({ currentPassword: "Current password is incorrect." });
                  return;
                }

                setIsSubmitting(true);
                userService.resetPassword(user.id, passwordValues.newPassword, user.id);
                setPasswordValues({
                  currentPassword: "",
                  newPassword: "",
                  confirmPassword: "",
                });
                setIsSubmitting(false);
              }}
            />

            <AccountSettingsForm
              values={formSettings}
              isSubmitting={isSubmitting}
              onChange={(field, value) =>
                setSettingsValues((current) => ({
                  ...(current ?? formSettings),
                  [field]: value,
                }))
              }
              onSubmit={() => {
                const validation = validateAccountSettings(formSettings);
                if (!validation.success) return;
                setIsSubmitting(true);
                setUserPreferences(user.id, formSettings);
                setIsSubmitting(false);
              }}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
