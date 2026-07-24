import { BACKGROUND } from "@/features/experience/constants/design-tokens";
import { ExperienceContent } from "@/features/experience/layout/experience-content";
import { ExperienceFooter } from "@/features/experience/layout/experience-footer";
import { PageContainer } from "@/features/experience/layout/page-container";
import { cn } from "@/lib/utils";

type ExperienceWorkspaceLayoutProps = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  header?: React.ReactNode;
  toolbar?: React.ReactNode;
  statusBar?: React.ReactNode;
  className?: string;
  showFooter?: boolean;
};

/**
 * Workspace shell for equipment-focused pages.
 * Composes sidebar + optional header/toolbar slots without replacing features/workspace logic.
 */
export function ExperienceWorkspaceLayout({
  children,
  sidebar,
  header,
  toolbar,
  statusBar,
  className,
  showFooter = false,
}: ExperienceWorkspaceLayoutProps) {
  return (
    <div className={cn("flex min-h-svh", BACKGROUND.canvas, className)}>
      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col">
        {header}
        {toolbar}

        <PageContainer>
          <ExperienceContent>{children}</ExperienceContent>
        </PageContainer>

        {statusBar}
        {showFooter ? <ExperienceFooter /> : null}
      </div>
    </div>
  );
}
