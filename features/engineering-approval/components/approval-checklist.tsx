import { CheckCircle2, XCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ReviewChecklistItem } from "@/features/engineering-approval/types";

type ApprovalChecklistProps = {
  items: ReviewChecklistItem[];
  complete: boolean;
};

export function ApprovalChecklist({ items, complete }: ApprovalChecklistProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>Supervisor Review Checklist</span>
          <span
            className={`text-xs font-normal ${complete ? "text-emerald-600" : "text-amber-600"}`}
          >
            {complete ? "All items passed" : "Review required"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-2 rounded-lg border border-border/40 px-3 py-2 text-sm"
          >
            {item.passed ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            )}
            <div>
              <p className="font-medium">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.detail}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
