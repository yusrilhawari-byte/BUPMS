import { TYPOGRAPHY } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type ExperienceFooterProps = {
  children?: React.ReactNode;
  className?: string;
};

/** Placeholder footer — reserved for future operational metadata. */
export function ExperienceFooter({ children, className }: ExperienceFooterProps) {
  return (
    <footer
      className={cn(
        "mt-auto border-t border-border/30 px-6 py-4 text-center sm:px-8",
        TYPOGRAPHY.caption,
        className
      )}
    >
      {children ?? "BUPMS Engineering Decision Operating System"}
    </footer>
  );
}
