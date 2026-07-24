"use client";

import { useAuth } from "@/features/auth/hooks/use-auth";

export function useSession() {
  const { session, isLoading, isAuthenticated, refreshSession } = useAuth();
  return { session, isLoading, isAuthenticated, refreshSession };
}
