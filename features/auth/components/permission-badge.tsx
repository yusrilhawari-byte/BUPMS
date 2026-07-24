import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PermissionBadgeProps = {
  code: string;
  className?: string;
};

export function PermissionBadge({ code, className }: PermissionBadgeProps) {
  const label = code.replace(/\./g, " · ");

  return (
    <Badge variant="secondary" className={cn("font-mono text-[11px]", className)}>
      {label}
    </Badge>
  );
}
