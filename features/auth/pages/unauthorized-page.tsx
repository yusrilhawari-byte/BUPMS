import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";

export function UnauthorizedPage() {
  return (
    <PageShell>
      <div className="max-w-md space-y-4 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          401 Unauthorized
        </p>
        <h1 className="text-2xl font-semibold">Sign in required</h1>
        <p className="text-sm text-muted-foreground">
          You must be signed in to access this page.
        </p>
        <Link
          href={AUTH_ROUTES.login}
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Go to Sign In
        </Link>
      </div>
    </PageShell>
  );
}
