import type { Metadata } from "next";

import { MissionControlDashboard } from "@/features/dashboard/components/mission-control-dashboard";
import { APP_NAME } from "@/lib/constants/app";

export const metadata: Metadata = {
  title: "Mission Control",
  description: `${APP_NAME} operational decision support dashboard.`,
};

export default function MissionControlPage() {
  return <MissionControlDashboard />;
}
