import type { Metadata } from "next";

import { MasterDataHubPage } from "@/features/master-data/pages/master-data-hub-page";

export const metadata: Metadata = {
  title: "Master Data",
};

export default function Page() {
  return <MasterDataHubPage />;
}
