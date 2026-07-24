"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Lock, Menu, X } from "lucide-react";
import { useState } from "react";

import { AppLogo } from "@/components/branding/app-logo";
import { Button } from "@/components/ui/button";
import { useExperienceLayout } from "@/features/experience/hooks/use-experience";
import { SidebarLayout } from "@/features/experience/layout/sidebar-layout";
import { usePrivilegeElevation } from "@/features/privilege-elevation/hooks/use-privilege-elevation";
import { getPermissionForHref } from "@/features/privilege-elevation/utils/effective-permissions";
import { APP_NAME } from "@/lib/constants/app";
import { NAV_GROUPS, type NavItem } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";

function isNavActive(pathname: string, item: NavItem): boolean {
  const itemPath = item.href.split("?")[0] ?? item.href;
  if (pathname === itemPath) return true;
  if (item.id === "boiler" && pathname === "/boiler") return true;
  if (item.id === "mission-control" && pathname === "/mission-control") return true;
  if (item.id === "logsheet" && pathname === "/logsheet") return true;
  if (item.id === "users" && pathname.startsWith("/users")) return true;
  return false;
}

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { hasEffectivePermission, openElevationDialog } = usePrivilegeElevation();
  const { sidebarOpen, setSidebarOpen } = useExperienceLayout();
  const [comingSoonLabel, setComingSoonLabel] = useState<string | null>(null);

  function closeSidebar() {
    setSidebarOpen(false);
  }

  function handleNavClick(item: NavItem) {
    closeSidebar();
    if (item.implemented === false || item.href.startsWith("#")) {
      setComingSoonLabel(item.label);
      window.setTimeout(() => setComingSoonLabel(null), 3000);
      return;
    }
    router.push(item.href);
  }

  function handleProtectedNavClick(
    item: NavItem,
    permission: NonNullable<ReturnType<typeof getPermissionForHref>>
  ) {
    closeSidebar();
    if (hasEffectivePermission(permission)) {
      router.push(item.href);
      return;
    }
    openElevationDialog(permission, item.href);
  }

  function renderNavItem(item: NavItem) {
    const Icon = item.icon;
    const isActive = isNavActive(pathname, item);

    if (item.implemented === false || item.href.startsWith("#")) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleNavClick(item)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
        >
          <Icon className="size-4 shrink-0" />
          {item.label}
        </button>
      );
    }

    const requiredPermission = getPermissionForHref(item.href);
    const isLocked = requiredPermission !== null && !hasEffectivePermission(requiredPermission);

    if (isLocked && requiredPermission) {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => handleProtectedNavClick(item, requiredPermission)}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
            isActive
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
          )}
          aria-label={`${item.label} — authorization required`}
        >
          <Icon className="size-4 shrink-0" />
          <span className="flex-1">{item.label}</span>
          <Lock className="size-3.5 shrink-0 text-[var(--status-attention)]" aria-hidden />
        </button>
      );
    }

    return (
      <Link
        key={item.id}
        href={item.href}
        onClick={closeSidebar}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
        )}
      >
        <Icon className="size-4 shrink-0" />
        {item.label}
      </Link>
    );
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 border-border/50 bg-card lg:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
      >
        {sidebarOpen ? <X /> : <Menu />}
      </Button>

      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={closeSidebar}
          aria-label="Close navigation overlay"
        />
      ) : null}

      <SidebarLayout
        className={cn(sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}
      >
        <div className="flex items-center gap-3 border-b border-sidebar-border/60 px-5 py-5">
          <AppLogo className="size-10 rounded-xl" iconClassName="size-5" />
          <div>
            <p className="text-sm font-semibold">{APP_NAME}</p>
            <p className="text-xs text-muted-foreground">Engineering OS</p>
          </div>
        </div>

        {comingSoonLabel ? (
          <div
            role="status"
            aria-live="polite"
            className="mx-3 mt-3 rounded-lg border border-dashed border-border/80 bg-muted/20 px-3 py-2 text-xs text-muted-foreground"
          >
            {comingSoonLabel} — Coming Soon
          </div>
        ) : null}

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.id} className={cn(groupIndex > 0 && "mt-6 border-t border-sidebar-border/40 pt-4")}>
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
                {group.label}
              </p>
              <div className="space-y-1">{group.items.map(renderNavItem)}</div>
            </div>
          ))}
        </nav>
      </SidebarLayout>
    </>
  );
}
