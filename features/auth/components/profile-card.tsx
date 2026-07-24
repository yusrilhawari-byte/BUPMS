import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RoleBadge } from "@/features/auth/components/role-badge";
import { UserAvatar } from "@/features/auth/components/user-avatar";
import type { AuthUser } from "@/features/auth/types";

type ProfileCardProps = {
  user: AuthUser;
};

export function ProfileCard({ user }: ProfileCardProps) {
  return (
    <Card className="rounded-2xl border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
        <UserAvatar name={user.fullName} avatarUrl={user.avatarUrl} size="lg" />
        <div className="space-y-1">
          <CardTitle className="text-lg">{user.fullName}</CardTitle>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
          <RoleBadge roleId={user.roleId} />
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
        <ProfileField label="Email" value={user.email} />
        <ProfileField label="Employee ID" value={user.employeeId} />
        <ProfileField label="Department" value={user.departmentName} />
        <ProfileField label="Plant" value={user.plantName} />
        <ProfileField label="Area" value={user.areaName} />
        <ProfileField label="Shift" value={user.shiftName} />
        <ProfileField label="Status" value={user.status} />
        <ProfileField
          label="Last Login"
          value={user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "—"}
        />
      </CardContent>
    </Card>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/30 px-3 py-2">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium capitalize text-foreground">{value}</p>
    </div>
  );
}
