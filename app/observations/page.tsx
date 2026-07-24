import type { Metadata } from "next";

import { ObservationHubPage } from "@/features/engineering-observation";

export const metadata: Metadata = {
  title: "Engineering Observations",
  description: "Immutable engineering observation records for the Engineering Pipeline.",
};

export default function ObservationsPage() {
  return <ObservationHubPage />;
}
