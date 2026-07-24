import type { Metadata } from "next";

import { ExecutiveDashboardPage } from "@/features/executive-dashboard";

export const metadata: Metadata = {
  title: "Executive Dashboard | BUPMS",
};

export default function ExecutiveDashboardRoutePage() {
  return <ExecutiveDashboardPage />;
}
