import { Suspense } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { ElevationPage } from "@/features/privilege-elevation/pages/elevation-page";

export default function AuthElevationRoutePage() {
  return (
    <Suspense fallback={<LoadingState label="Loading authorization…" />}>
      <ElevationPage />
    </Suspense>
  );
}
