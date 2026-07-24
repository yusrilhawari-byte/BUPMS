"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/features/auth/components/loading-state";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { ParameterLibrary } from "@/features/engineering-variable-registry/components/parameter-library";

export function ParameterLibraryPage() {
  const { user, isLoading } = useUser();

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.evrRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : (
        <AppShell
          title="Boiler Parameter Library"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-5xl">
            <ParameterLibrary />
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}
