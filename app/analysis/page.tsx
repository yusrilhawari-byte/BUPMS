import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { OperatorAnalysisPage } from "@/features/operator-analysis";

export const metadata: Metadata = {
  title: "Engineering Analysis",
  description: "Live operator engineering analysis viewer.",
};

export default function AnalysisPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading analysis…" />}>
      <OperatorAnalysisPage />
    </Suspense>
  );
}
