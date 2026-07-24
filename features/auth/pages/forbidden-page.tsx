import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";

export function ForbiddenPage() {
  return (
    <PageShell>
      <div className="max-w-md space-y-4 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          403 Forbidden
        </p>
        <h1 className="text-2xl font-semibold">Access denied</h1>
        <p className="text-sm text-muted-foreground">
          You do not have permission to view this resource.
        </p>
        <Link
          href={AUTH_ROUTES.home}
          className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-muted"
        >
          Return to Mission Control
        </Link>
      </div>
    </PageShell>
  );
}
