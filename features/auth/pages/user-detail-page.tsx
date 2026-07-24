"use client";

import { useMemo } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/features/auth/components/empty-state";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { UserDetail } from "@/features/auth/components/user-detail";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { userService } from "@/features/auth/services/user-service";

type UserDetailPageProps = {
  userId: string;
};

export function UserDetailPage({ userId }: UserDetailPageProps) {
  const { user: currentUser, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const targetUser = useMemo(() => userService.getUser(userId), [userId]);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.userRead}>
      {isLoading || !currentUser ? (
        <LoadingState label="Loading user…" />
      ) : !targetUser ? (
        <AppShell
          title="User Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={currentUser.shiftName}
          userName={currentUser.fullName}
        >
          <EmptyState title="User not found" description="The requested user does not exist." />
        </AppShell>
      ) : (
        <AppShell
          title="User Detail"
          lastUpdate={new Date().toLocaleString()}
          shift={currentUser.shiftName}
          userName={currentUser.fullName}
        >
          <div className="mx-auto max-w-3xl">
            <UserDetail
              user={targetUser}
              canManage={hasPermission(AUTH_PERMISSIONS.userUpdate)}
              onDisable={() => userService.disableUser(targetUser.id, currentUser.id)}
              onEnable={() => userService.enableUser(targetUser.id, currentUser.id)}
              onResetPassword={() => userService.resetPassword(targetUser.id, "password123", currentUser.id)}
            />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
