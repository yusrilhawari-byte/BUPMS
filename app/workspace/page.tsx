import type { Metadata } from "next";

import { WorkspaceFrameworkDemo } from "@/features/workspace";

export const metadata: Metadata = {
  title: "Workspace Framework",
  description:
    "BUPMS reusable workspace shell for engineering modules.",
};

export default function WorkspaceFrameworkPage() {
  return <WorkspaceFrameworkDemo />;
}
