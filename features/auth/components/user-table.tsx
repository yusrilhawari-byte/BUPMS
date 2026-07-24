import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { RoleBadge } from "@/features/auth/components/role-badge";
import { UserAvatar } from "@/features/auth/components/user-avatar";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import type { AuthUser } from "@/features/auth/types";

type UserTableProps = {
  users: AuthUser[];
  canManage?: boolean;
};

export function UserTable({ users, canManage = false }: UserTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
      <table className="min-w-full divide-y divide-border/60 text-sm">
        <thead className="bg-muted/30">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">User</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Role</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Plant</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
            <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-muted/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <UserAvatar name={user.fullName} avatarUrl={user.avatarUrl} size="sm" />
                  <div>
                    <p className="font-medium">{user.fullName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <RoleBadge roleId={user.roleId} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">{user.plantName}</td>
              <td className="px-4 py-3">
                <StatusBadge status={user.status} />
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={AUTH_ROUTES.userDetail(user.id)}
                  className="inline-flex h-8 items-center justify-center rounded-md px-3 text-sm font-medium hover:bg-muted"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {canManage ? (
        <div className="border-t border-border/60 px-4 py-3">
          <Link
            href={AUTH_ROUTES.usersNew}
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Create User
          </Link>
        </div>
      ) : null}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "active"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : "bg-slate-50 text-slate-600 border-slate-200";

  return (
    <Badge variant="outline" className={variant}>
      {status}
    </Badge>
  );
}
