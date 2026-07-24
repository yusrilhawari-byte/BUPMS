import type { Metadata } from "next";

import { UserDetailPage } from "@/features/auth/pages/user-detail-page";

export const metadata: Metadata = {
  title: "User Detail",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <UserDetailPage userId={id} />;
}
