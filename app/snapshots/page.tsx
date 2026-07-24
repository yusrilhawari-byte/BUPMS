import type { Metadata } from "next";

import { SnapshotHubPage } from "@/features/engineering-snapshot";

export const metadata: Metadata = {
  title: "Engineering Snapshots",
  description: "Canonical engineering snapshots for the Engineering Pipeline.",
};

export default function SnapshotsPage() {
  return <SnapshotHubPage />;
}
