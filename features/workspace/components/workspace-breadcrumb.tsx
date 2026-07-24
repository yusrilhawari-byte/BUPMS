import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { WorkspaceBreadcrumbItem } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceBreadcrumbProps = {
  items: WorkspaceBreadcrumbItem[];
  className?: string;
};

export function WorkspaceBreadcrumb({
  items,
  className,
}: WorkspaceBreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1 overflow-x-auto px-4 py-2 text-sm text-muted-foreground sm:px-6",
        className
      )}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 ? (
              <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
            ) : null}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "whitespace-nowrap",
                  isLast && "font-medium text-foreground"
                )}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
