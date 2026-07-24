import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { ShiftReportHubPage } from "@/features/shift-report";

export const metadata: Metadata = {
  title: "Engineering Shift Reports",
  description: "Automatic engineering shift reports from completed executions.",
};

export default function ShiftReportsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading shift reports…" />}>
      <ShiftReportHubPage />
    </Suspense>
  );
}
