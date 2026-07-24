import { DatabaseZap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { WorkspaceEmptyStateData } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceEmptyStateProps = {
  data: WorkspaceEmptyStateData;
  onAction?: (action: string) => void;
  className?: string;
};

export function WorkspaceEmptyState({
  data,
  onAction,
  className,
}: WorkspaceEmptyStateProps) {
  return (
    <Card className={cn("mx-auto max-w-lg bg-white shadow-sm", className)}>
      <CardContent className="space-y-6 py-10 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted/50">
          <DatabaseZap className="size-7 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold">{data.title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {data.description}
          </p>
        </div>

        {data.reasons.length > 0 ? (
          <div className="rounded-lg border border-dashed border-border/80 bg-muted/10 px-4 py-3 text-left">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Possible Reasons
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {data.reasons.map((reason) => (
                <li key={reason} className="flex gap-2">
                  <span className="text-primary">·</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {data.suggestedActions.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Suggested Actions
            </p>
            <div className="flex flex-col gap-2">
              {data.suggestedActions.map((action) => (
                <Button
                  key={action}
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => onAction?.(action)}
                >
                  {action}
                </Button>
              ))}
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
