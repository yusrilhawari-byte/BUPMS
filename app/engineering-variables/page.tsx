import type { Metadata } from "next";

import { EvrHubPage } from "@/features/engineering-variable-registry/pages/evr-hub-page";

export const metadata: Metadata = {
  title: "Engineering Variables",
};

export default function Page() {
  return <EvrHubPage />;
}
