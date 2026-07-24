"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { LoadingState } from "@/features/auth/components/loading-state";
import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";

export function LogoutPage() {
  const router = useRouter();
  const { logout, isLoading } = useAuth();

  useEffect(() => {
    void (async () => {
      await logout();
      router.replace(AUTH_ROUTES.login);
    })();
  }, [logout, router]);

  return <LoadingState label={isLoading ? "Signing out…" : "Redirecting…"} />;
}
