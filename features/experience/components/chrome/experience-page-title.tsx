import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperiencePageTitleProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function ExperiencePageTitle({
  title,
  description,
  action,
  className,
}: ExperiencePageTitleProps) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-4", className)}>
      <div className="space-y-1">
        <h2 className={TYPOGRAPHY.pageTitle}>{title}</h2>
        {description ? <p className={TYPOGRAPHY.sectionDescription}>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
