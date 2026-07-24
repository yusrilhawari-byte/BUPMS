import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { ValidationDashboardPage } from "@/features/system-validation";

export const metadata: Metadata = {
  title: "System Validation | BUPMS",
};

export default function SystemValidationPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading validation…" />}>
      <ValidationDashboardPage />
    </Suspense>
  );
}
