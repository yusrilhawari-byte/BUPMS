"use client";

import { Suspense } from "react";

import { LoginForm } from "@/features/auth/components/login-form";
import { LoadingState } from "@/features/auth/components/loading-state";

export function LoginCard() {
  return (
    <Suspense fallback={<LoadingState label="Preparing sign in…" />}>
      <LoginForm />
    </Suspense>
  );
}
