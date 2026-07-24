import type { Metadata } from "next";

import { AppFooter } from "@/components/layout/app-footer";
import { PageShell } from "@/components/layout/page-shell";
import { LoginCard } from "@/features/auth/components/login-card";
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_TAGLINE,
} from "@/lib/constants/app";

export const metadata: Metadata = {
  title: "Sign In",
  description: `${APP_NAME} — ${APP_DESCRIPTION}. ${APP_TAGLINE}`,
};

export default function LoginPage() {
  return (
    <PageShell>
      <LoginCard />
      <AppFooter />
    </PageShell>
  );
}
