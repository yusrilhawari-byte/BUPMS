import { COMPOSITE } from "@/features/experience/constants/design-tokens";
import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "main" | "div" | "section";
};

export function PageContainer({ children, className, as: Tag = "main" }: PageContainerProps) {
  return <Tag className={cn(COMPOSITE.pageContainer, className)}>{children}</Tag>;
}
