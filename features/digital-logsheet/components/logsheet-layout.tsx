"use client";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { cn } from "@/lib/utils";

type LogsheetLayoutProps = {
  title: string;
  description?: string;
  toolbar: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function LogsheetLayout({
  title,
  description,
  toolbar,
  children,
  className,
}: LogsheetLayoutProps) {
  return (
    <div className="flex min-h-svh bg-[oklch(0.985_0.004_250)]">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-border/70 bg-white px-4 py-5 sm:px-6">
          <p className="text-xs font-medium tracking-wide text-primary uppercase">
            Digital Logsheet
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">{title}</h1>
          {description ? (
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              {description}
            </p>
          ) : null}
        </header>

        {toolbar}

        <main className={cn("flex-1 px-4 py-6 sm:px-6", className)}>
          {children}
        </main>
      </div>
    </div>
  );
}
