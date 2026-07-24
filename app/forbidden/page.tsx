import type { Metadata } from "next";

import { ForbiddenPage } from "@/features/auth/pages/forbidden-page";

export const metadata: Metadata = {
  title: "Forbidden",
};

export default function Page() {
  return <ForbiddenPage />;
}
