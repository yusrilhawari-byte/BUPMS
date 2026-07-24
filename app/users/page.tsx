import type { Metadata } from "next";

import { UsersListPage } from "@/features/auth/pages/users-list-page";

export const metadata: Metadata = {
  title: "Users",
};

export default function Page() {
  return <UsersListPage />;
}
