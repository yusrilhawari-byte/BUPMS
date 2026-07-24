import { BACKGROUND } from "@/features/experience/constants/design-tokens";
import { ExperienceContent } from "@/features/experience/layout/experience-content";
import { ExperienceFooter } from "@/features/experience/layout/experience-footer";
import { ExperienceHeader, type ExperienceHeaderProps } from "@/features/experience/layout/experience-header";
import { PageContainer } from "@/features/experience/layout/page-container";
import { cn } from "@/lib/utils";

type ExperienceLayoutProps = ExperienceHeaderProps & {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  className?: string;
  contentClassName?: string;
  showFooter?: boolean;
};

export function ExperienceLayout({
  children,
  sidebar,
  showFooter = false,
  className,
  contentClassName,
  ...headerProps
}: ExperienceLayoutProps) {
  return (
    <div className={cn("flex min-h-svh", BACKGROUND.canvas, className)}>
      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col">
        <ExperienceHeader {...headerProps} />

        <PageContainer className={contentClassName}>
          <ExperienceContent>{children}</ExperienceContent>
        </PageContainer>

        {showFooter ? <ExperienceFooter /> : null}
      </div>
    </div>
  );
}
