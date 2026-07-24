"use client";

import { Lock, User, LockKeyhole } from "lucide-react";
import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InputField } from "@/components/ui/input-field";
import { PERMISSION_LABELS } from "@/features/privilege-elevation/constants";
import type { ElevationRequestState } from "@/features/privilege-elevation/types";

type AuthorizationRequiredDialogProps = {
  open: boolean;
  request: ElevationRequestState | null;
  eligibleRoles: string[];
  isSubmitting: boolean;
  error: string | null;
  onAuthorize: (credentials: { identifier: string; password: string }) => Promise<void>;
  onCancel: () => void;
};

export function AuthorizationRequiredDialog({
  open,
  request,
  eligibleRoles,
  isSubmitting,
  error,
  onAuthorize,
  onCancel,
}: AuthorizationRequiredDialogProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const moduleLabel =
    request?.moduleLabel ??
    (request ? PERMISSION_LABELS[request.permission] ?? request.permission : "Protected module");

  const handleSubmit = useCallback(async () => {
    await onAuthorize({ identifier: identifier.trim(), password });
  }, [identifier, password, onAuthorize]);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onCancel();
      }}
    >
      <DialogContent showCloseButton={!isSubmitting}>
        <DialogHeader>
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-amber-50 text-amber-700 sm:mx-0">
            <Lock className="size-5" />
          </div>
          <DialogTitle>Authorization Required</DialogTitle>
          <DialogDescription>
            {moduleLabel} requires elevated access. Sign in with an authorized account to
            continue. Your operator session remains active.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">Authorized roles</p>
            <p className="mt-1">{eligibleRoles.join(" · ")}</p>
          </div>

          <InputField
            id="elevation-identifier"
            label="Username or email"
            placeholder="Authorized account"
            value={identifier}
            onChange={setIdentifier}
            icon={User}
            autoComplete="username"
            required
          />

          <InputField
            id="elevation-password"
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={setPassword}
            icon={LockKeyhole}
            autoComplete="current-password"
            required
          />

          {error ? (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" disabled={isSubmitting} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isSubmitting || !identifier.trim() || !password}
            onClick={() => void handleSubmit()}
          >
            {isSubmitting ? "Authorizing…" : "Authorize"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
