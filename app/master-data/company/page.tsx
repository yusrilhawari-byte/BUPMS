import type { Metadata } from "next";

import { CompanyPage } from "@/features/master-data/pages/company-page";

export const metadata: Metadata = {
  title: "Company",
};

export default function Page() {
  return <CompanyPage />;
}
