import type { Metadata } from "next";

import { VariableDetailPage } from "@/features/engineering-variable-registry/pages/variable-detail-page";

export const metadata: Metadata = {
  title: "Variable Detail",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <VariableDetailPage variableId={id} />;
}
