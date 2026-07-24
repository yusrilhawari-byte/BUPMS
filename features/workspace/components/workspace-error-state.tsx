import { AlertCircle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { WorkspaceErrorStateData } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceErrorStateProps = {
  data: WorkspaceErrorStateData;
  className?: string;
};

export function WorkspaceErrorState({
  data,
  className,
}: WorkspaceErrorStateProps) {
  return (
    <Card
      className={cn(
        "mx-auto max-w-lg border-red-200 bg-white shadow-sm",
        className
      )}
    >
      <CardContent className="space-y-5 py-8">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-50">
            <AlertCircle className="size-5 text-red-600" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{data.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.reason}
            </p>
          </div>
        </div>

        {data.lastAvailableValue ? (
          <div className="rounded-lg border border-border/70 bg-muted/10 px-4 py-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Last Available Value
            </p>
            <p className="mt-1 text-sm">{data.lastAvailableValue}</p>
          </div>
        ) : null}

        {data.onRetry ? (
          <Button variant="outline" className="w-full" onClick={data.onRetry}>
            <RotateCcw />
            Retry
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
