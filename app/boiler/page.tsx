import { Suspense } from "react";
import type { Metadata } from "next";

import { BoilerWorkspace } from "@/features/boiler-health";
import { WorkspaceLoading } from "@/features/workspace";

export const metadata: Metadata = {
  title: "Boiler Workspace",
  description: "Boiler health summary and operational workspace.",
};

export default function BoilerPage() {
  return (
    <Suspense fallback={<WorkspaceLoading />}>
      <BoilerWorkspace />
    </Suspense>
  );
}
