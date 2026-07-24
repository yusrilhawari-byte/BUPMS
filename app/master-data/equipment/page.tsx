import type { Metadata } from "next";

import { EquipmentListPage } from "@/features/master-data/pages/equipment-list-page";

export const metadata: Metadata = {
  title: "Equipment",
};

export default function Page() {
  return <EquipmentListPage />;
}
