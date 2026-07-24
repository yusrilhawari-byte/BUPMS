import { Suspense } from "react";
import type { Metadata } from "next";

import { ProductionLogsheetPage } from "@/features/production-logsheet";
import { WorkspaceLoading } from "@/features/workspace";

export const metadata: Metadata = {
  title: "Production Logsheet",
  description:
    "Registry-driven production inspection logsheet — missions generated from EVR collection strategy.",
};

export default function LogsheetPage() {
  return (
    <Suspense fallback={<WorkspaceLoading />}>
      <ProductionLogsheetPage />
    </Suspense>
  );
}
