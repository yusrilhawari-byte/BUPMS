"use client";

import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/features/auth/components/empty-state";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { UserTable } from "@/features/auth/components/user-table";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { usePermission } from "@/features/auth/hooks/use-permission";
import { useUser } from "@/features/auth/hooks/use-user";
import { userService } from "@/features/auth/services/user-service";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

export function UsersListPage() {
  const router = useRouter();
  const { user, isLoading } = useUser();
  const { hasPermission } = usePermission();
  const users = useMemo(() => userService.listUsers(), []);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.userRead}>
      {isLoading || !user ? (
        <LoadingState label="Loading users…" />
      ) : (
        <AppShell
          title="User Management"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          {users.length === 0 ? (
            <EmptyState
              title="No users found"
              description="Create the first user account to get started."
              actionLabel="Create User"
              onAction={() => router.push(AUTH_ROUTES.usersNew)}
            />
          ) : (
            <UserTable
              users={users}
              canManage={hasPermission(AUTH_PERMISSIONS.userCreate)}
            />
          )}
        </AppShell>
      )}
    </ProtectedContent>
  );
}
