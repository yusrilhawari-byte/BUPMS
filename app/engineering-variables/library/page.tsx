import type { Metadata } from "next";

import { ParameterLibraryPage } from "@/features/engineering-variable-registry/pages/parameter-library-page";

export const metadata: Metadata = {
  title: "Parameter Library",
};

export default function Page() {
  return <ParameterLibraryPage />;
}
