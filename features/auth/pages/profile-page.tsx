"use client";

import { AppShell } from "@/components/layout/app-shell";
import { ProfileCard } from "@/features/auth/components/profile-card";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";

export function ProfilePage() {
  const { user, isLoading } = useUser();

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.profileRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading profile…" />
      ) : (
        <AppShell
          title="Profile"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-3xl">
            <ProfileCard user={user} />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
