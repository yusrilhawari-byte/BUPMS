"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

import { AUTH_ROUTES } from "@/features/auth/constants/routes";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { validateLogin } from "@/features/auth/validators";
import type { LoginFormErrors, LoginFormValues } from "@/features/auth/types";

const initialValues: LoginFormValues = {
  identifier: "",
  password: "",
  rememberMe: false,
  loginMode: "username",
};

export function useLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = useCallback(
    <K extends keyof LoginFormValues>(field: K, value: LoginFormValues[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
      setFormError(null);
    },
    []
  );

  const handleSubmit = useCallback(async () => {
    const validation = validateLogin(values);
    if (!validation.success) {
      setErrors(validation.errors as LoginFormErrors);
      return false;
    }

    setIsSubmitting(true);
    setFormError(null);

    const result = await login({
      identifier: values.identifier.trim(),
      password: values.password,
      rememberMe: values.rememberMe,
    });

    setIsSubmitting(false);

    if (!result.success) {
      setFormError(result.error ?? "Sign in failed.");
      return false;
    }

    const callbackUrl = searchParams.get("callbackUrl");
    router.push(callbackUrl ?? AUTH_ROUTES.home);
    return true;
  }, [login, router, searchParams, values]);

  return {
    values,
    errors,
    formError,
    isSubmitting,
    updateField,
    handleSubmit,
    setLoginMode: (mode: LoginFormValues["loginMode"]) => updateField("loginMode", mode),
  };
}
