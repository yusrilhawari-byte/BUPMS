"use client";

import { useAuth } from "@/features/auth/hooks/use-auth";

export function useUser() {
  const { user, isLoading, isAuthenticated } = useAuth();
  return { user, isLoading, isAuthenticated };
}
