import type { Metadata } from "next";

import { EquipmentDetailPage } from "@/features/master-data/pages/equipment-detail-page";

export const metadata: Metadata = {
  title: "Equipment Detail",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <EquipmentDetailPage equipmentId={id} />;
}
