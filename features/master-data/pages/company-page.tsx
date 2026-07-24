"use client";

import { AppShell } from "@/components/layout/app-shell";
import { StatusBadge } from "@/features/master-data/components/status-badge";
import { companyService } from "@/features/master-data/services/company-service";
import { ProtectedContent } from "@/features/auth/components/protected-content";
import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_PERMISSIONS } from "@/features/auth/constants/permissions";
import { useUser } from "@/features/auth/hooks/use-user";
import { useMemo } from "react";

export function CompanyPage() {
  const { user, isLoading } = useUser();
  const company = useMemo(() => companyService.getDefaultCompany(), []);

  return (
    <ProtectedContent permission={AUTH_PERMISSIONS.masterDataRead}>
      {isLoading || !user ? (
        <LoadingState />
      ) : !company ? (
        <AppShell title="Company" lastUpdate="—" shift={user.shiftName} userName={user.fullName}>
          <p className="text-sm text-muted-foreground">No company configured.</p>
        </AppShell>
      ) : (
        <AppShell
          title="Company"
          lastUpdate={new Date().toLocaleString()}
          shift={user.shiftName}
          userName={user.fullName}
        >
          <div className="mx-auto max-w-2xl rounded-xl border border-border/60 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{company.name}</h2>
              <StatusBadge status={company.status} />
            </div>
            <dl className="mt-4 grid gap-3 text-sm">
              <Field label="Code" value={company.code} />
              <Field label="Description" value={company.description} />
            </dl>
          </div>
        </AppShell>
      )}
    </ProtectedContent>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
