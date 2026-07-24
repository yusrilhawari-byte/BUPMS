import type { Metadata } from "next";

import { EquipmentNewPage } from "@/features/master-data/pages/equipment-new-page";

export const metadata: Metadata = {
  title: "New Equipment",
};

export default function Page() {
  return <EquipmentNewPage />;
}
