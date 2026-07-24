import type { Metadata } from "next";

import { LogoutPage } from "@/features/auth/pages/logout-page";

export const metadata: Metadata = {
  title: "Sign Out",
};

export default function Page() {
  return <LogoutPage />;
}
