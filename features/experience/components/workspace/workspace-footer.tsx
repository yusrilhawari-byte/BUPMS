"use client";

import { cn } from "@/lib/utils";

type WorkspaceFooterProps = {
  children?: React.ReactNode;
  className?: string;
};

export function WorkspaceFooter({ children, className }: WorkspaceFooterProps) {
  if (!children) return null;

  return (
    <div className={cn("border-t border-border/20 px-4 py-3 text-xs text-muted-foreground", className)}>
      {children}
    </div>
  );
}
