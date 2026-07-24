import { AppSidebar } from "@/components/layout/app-sidebar";
import { ExperienceLayout } from "@/features/experience/layout/experience-layout";
import { cn } from "@/lib/utils";

type AppShellProps = {
  title: string;
  lastUpdate: string;
  shift: string;
  userName: string;
  children: React.ReactNode;
  className?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
};

export function AppShell({
  title,
  lastUpdate,
  shift,
  userName,
  children,
  className,
  onRefresh,
  isRefreshing,
}: AppShellProps) {
  return (
    <ExperienceLayout
      title={title}
      lastUpdate={lastUpdate}
      shift={shift}
      userName={userName}
      onRefresh={onRefresh}
      isRefreshing={isRefreshing}
      sidebar={<AppSidebar />}
      contentClassName={cn(className)}
    >
      {children}
    </ExperienceLayout>
  );
}
