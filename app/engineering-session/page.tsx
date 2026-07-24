import type { Metadata } from "next";

import { EngineeringSessionDashboard } from "@/features/engineering-session";

export const metadata: Metadata = {
  title: "Engineering Session",
  description:
    "Engineering session management, approval workflow, and audit trail.",
};

export default function EngineeringSessionPage() {
  return <EngineeringSessionDashboard />;
}
