import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperienceSectionHeaderProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function ExperienceSectionHeader({
  title,
  description,
  action,
  className,
}: ExperienceSectionHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <div className="space-y-1">
        <h3 className={TYPOGRAPHY.sectionTitle}>{title}</h3>
        {description ? <p className={TYPOGRAPHY.sectionDescription}>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
