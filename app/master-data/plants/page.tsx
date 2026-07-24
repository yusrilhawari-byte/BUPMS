import type { Metadata } from "next";

import { PlantsPage } from "@/features/master-data/pages/plants-page";

export const metadata: Metadata = {
  title: "Plants",
};

export default function Page() {
  return <PlantsPage />;
}
