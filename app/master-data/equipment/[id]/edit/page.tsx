import type { Metadata } from "next";

import { EquipmentEditPage } from "@/features/master-data/pages/equipment-edit-page";

export const metadata: Metadata = {
  title: "Edit Equipment",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <EquipmentEditPage equipmentId={id} />;
}
