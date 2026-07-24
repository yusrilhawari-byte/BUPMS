import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { ApprovalDashboardPage } from "@/features/engineering-approval";

export const metadata: Metadata = {
  title: "Approvals | BUPMS",
};

export default function ApprovalsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading approvals…" />}>
      <ApprovalDashboardPage />
    </Suspense>
  );
}
