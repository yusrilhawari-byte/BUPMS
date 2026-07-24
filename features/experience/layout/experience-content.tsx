import { SPACING } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperienceContentProps = {
  children: React.ReactNode;
  className?: string;
};

export function ExperienceContent({ children, className }: ExperienceContentProps) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col", SPACING.sectionGap, className)}>
      {children}
    </div>
  );
}
