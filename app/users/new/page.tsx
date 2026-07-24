import type { Metadata } from "next";

import { UserNewPage } from "@/features/auth/pages/user-new-page";

export const metadata: Metadata = {
  title: "Create User",
};

export default function Page() {
  return <UserNewPage />;
}
