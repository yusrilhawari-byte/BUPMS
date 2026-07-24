"use client";

import { Lock, Mail, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { InputField } from "@/components/ui/input-field";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoginHeader } from "@/features/auth/components/login-header";
import { LoginMeta } from "@/features/auth/components/login-meta";
import { useLoginForm } from "@/features/auth/hooks/use-login-form";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const { values, errors, formError, isSubmitting, updateField, handleSubmit, setLoginMode } =
    useLoginForm();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await handleSubmit();
  }

  return (
    <Card className="w-full max-w-[420px] rounded-2xl border-border/60 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
      <CardContent className="space-y-8 px-6 py-8 sm:px-8 sm:py-10">
        <LoginHeader />

        <Tabs
          value={values.loginMode}
          onValueChange={(value) => setLoginMode(value as "username" | "email")}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="username">Username</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
          </TabsList>

          <TabsContent value="username" className="mt-0" />
          <TabsContent value="email" className="mt-0" />
        </Tabs>

        <form className="space-y-5" onSubmit={onSubmit} noValidate>
          <InputField
            id="identifier"
            label={values.loginMode === "email" ? "Email" : "Username"}
            placeholder={
              values.loginMode === "email" ? "Enter your email" : "Enter your username"
            }
            value={values.identifier}
            onChange={(value) => updateField("identifier", value)}
            error={errors.identifier}
            icon={values.loginMode === "email" ? Mail : User}
            autoComplete={values.loginMode === "email" ? "email" : "username"}
            required
          />

          <InputField
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={(value) => updateField("password", value)}
            error={errors.password}
            icon={Lock}
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Checkbox
                id="rememberMe"
                checked={values.rememberMe}
                onCheckedChange={(checked) => updateField("rememberMe", checked === true)}
              />
              <Label
                htmlFor="rememberMe"
                className="cursor-pointer font-normal text-muted-foreground"
              >
                Remember Me
              </Label>
            </div>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="cursor-not-allowed text-sm text-muted-foreground/60"
            >
              Forgot Password
            </button>
          </div>

          {formError ? (
            <p className={cn("rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive")}>
              {formError}
            </p>
          ) : null}

          <Button
            type="submit"
            className="h-11 w-full rounded-lg text-sm font-medium transition-colors hover:bg-primary/90"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in…" : "Sign In"}
          </Button>
        </form>

        <LoginMeta />
      </CardContent>
    </Card>
  );
}
