import type { Metadata } from "next";

import { ExportHubPage } from "@/features/report-export";

export const metadata: Metadata = {
  title: "Report Export | BUPMS",
};

export default function ReportExportPage() {
  return <ExportHubPage />;
}
