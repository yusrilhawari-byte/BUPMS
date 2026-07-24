import type { Metadata } from "next";

import { UnauthorizedPage } from "@/features/auth/pages/unauthorized-page";

export const metadata: Metadata = {
  title: "Unauthorized",
};

export default function Page() {
  return <UnauthorizedPage />;
}
