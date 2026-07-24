import { Badge } from "@/components/ui/badge";
import { AUTH_ROLE_NAMES, type AuthRoleId } from "@/features/auth/constants/roles";
import { cn } from "@/lib/utils";

const ROLE_VARIANTS: Partial<Record<AuthRoleId, string>> = {
  "auth-role-administrator": "bg-red-50 text-red-700 border-red-200",
  "auth-role-plant-manager": "bg-violet-50 text-violet-700 border-violet-200",
  "auth-role-engineering-manager": "bg-blue-50 text-blue-700 border-blue-200",
  "auth-role-supervisor": "bg-amber-50 text-amber-700 border-amber-200",
  "auth-role-utility-engineer": "bg-cyan-50 text-cyan-700 border-cyan-200",
  "auth-role-operator": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "auth-role-viewer": "bg-slate-50 text-slate-600 border-slate-200",
};

type RoleBadgeProps = {
  roleId: AuthRoleId;
  className?: string;
};

export function RoleBadge({ roleId, className }: RoleBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", ROLE_VARIANTS[roleId], className)}
    >
      {AUTH_ROLE_NAMES[roleId]}
    </Badge>
  );
}
