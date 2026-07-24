import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { ExecutionHubPage } from "@/features/engineering-execution";

export const metadata: Metadata = {
  title: "Engineering Executions",
  description: "Engineering Intelligence Pipeline execution orchestrator.",
};

export default function ExecutionsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading executions…" />}>
      <ExecutionHubPage />
    </Suspense>
  );
}
