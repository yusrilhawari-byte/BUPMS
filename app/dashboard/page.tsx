import type { Metadata } from "next";

import { LiveDashboardPage } from "@/features/live-dashboard";

export const metadata: Metadata = {
  title: "Live Dashboard | BUPMS",
};

export default function DashboardPage() {
  return <LiveDashboardPage />;
}
