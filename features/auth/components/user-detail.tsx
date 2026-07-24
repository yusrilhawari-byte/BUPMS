"use client";

import { Button } from "@/components/ui/button";
import { PermissionBadge } from "@/features/auth/components/permission-badge";
import { ProfileCard } from "@/features/auth/components/profile-card";
import type { AuthUser } from "@/features/auth/types";

type UserDetailProps = {
  user: AuthUser;
  canManage?: boolean;
  onDisable?: () => void;
  onEnable?: () => void;
  onResetPassword?: () => void;
};

export function UserDetail({
  user,
  canManage = false,
  onDisable,
  onEnable,
  onResetPassword,
}: UserDetailProps) {
  return (
    <div className="space-y-6">
      <ProfileCard user={user} />

      <section className="rounded-xl border border-border/60 bg-white p-6">
        <h3 className="mb-3 text-sm font-medium text-foreground">Permissions</h3>
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((permission) => (
            <PermissionBadge key={permission} code={permission} />
          ))}
        </div>
      </section>

      {canManage ? (
        <div className="flex flex-wrap gap-2">
          {user.status === "active" ? (
            <Button variant="outline" type="button" onClick={onDisable}>
              Disable User
            </Button>
          ) : (
            <Button variant="outline" type="button" onClick={onEnable}>
              Enable User
            </Button>
          )}
          <Button variant="secondary" type="button" onClick={onResetPassword}>
            Reset Password
          </Button>
        </div>
      ) : null}
    </div>
  );
}
