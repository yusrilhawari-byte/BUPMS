import type { Metadata } from "next";

import { UtilitiesPage } from "@/features/master-data/pages/utilities-page";

export const metadata: Metadata = {
  title: "Utilities",
};

export default function Page() {
  return <UtilitiesPage />;
}
