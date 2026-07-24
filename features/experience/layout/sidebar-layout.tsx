import { BACKGROUND, SPACING } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type SidebarLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

export function SidebarLayout({ children, className }: SidebarLayoutProps) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex flex-col",
        SPACING.sidebarWidth,
        BACKGROUND.sidebar,
        "border-r border-sidebar-border/60 transition-transform lg:static lg:translate-x-0",
        className
      )}
    >
      {children}
    </aside>
  );
}
