"use client";

import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePrivilegeElevation } from "@/features/privilege-elevation/hooks/use-privilege-elevation";
import { AUTH_ROLE_NAMES } from "@/features/auth/constants/roles";

export function ElevationStatusBadge() {
  const { grant, revokeElevation } = usePrivilegeElevation();

  if (!grant) return null;

  const expiresAt = new Date(grant.expiresAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs text-violet-800">
      <ShieldCheck className="size-3.5 shrink-0" />
      <span>
        Elevated · {AUTH_ROLE_NAMES[grant.elevatorRoleId] ?? grant.elevatorName} · until{" "}
        {expiresAt}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-6 px-2 text-xs"
        onClick={() => void revokeElevation()}
      >
        End
      </Button>
    </div>
  );
}
