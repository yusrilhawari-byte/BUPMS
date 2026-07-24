"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/section-card";
import { buildBoilerInvestigationRoute } from "@/lib/constants/investigation-routes";
import type { IAlarm } from "@/shared/interfaces";
import { cn } from "@/lib/utils";

const PRIORITY_STYLES: Record<IAlarm["priority"], string> = {
  critical: "bg-red-50 text-red-700",
  high: "bg-orange-50 text-orange-700",
  medium: "bg-amber-50 text-amber-700",
  low: "bg-slate-100 text-slate-600",
};

type ActiveIssuesSectionProps = {
  issues: IAlarm[];
};

export function ActiveIssuesSection({ issues }: ActiveIssuesSectionProps) {
  const router = useRouter();

  return (
    <SectionCard
      title="Active Issues"
      description="Prioritized operational issues requiring engineering attention."
    >
      <div className="space-y-3">
        <div className="hidden gap-3 border-b border-border/70 pb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase md:grid md:grid-cols-[2fr_0.7fr_0.7fr_1fr_0.9fr]">
          <span>Issue</span>
          <span>Priority</span>
          <span>Started</span>
          <span>Impact</span>
          <span>Quick Action</span>
        </div>

        {issues.map((issue) => {
          const investigationHref = issue.investigation
            ? buildBoilerInvestigationRoute(issue.investigation.issueId)
            : null;

          return (
            <div
              key={issue.id}
              className={cn(
                "grid gap-3 rounded-xl border border-border/70 bg-muted/10 p-4 transition-colors md:grid-cols-[2fr_0.7fr_0.7fr_1fr_0.9fr] md:items-center",
                investigationHref && "hover:bg-muted/20"
              )}
            >
              <div>
                {investigationHref ? (
                  <Link
                    href={investigationHref}
                    className="text-sm font-medium text-primary transition-colors hover:underline"
                  >
                    {issue.issue}
                  </Link>
                ) : (
                  <p className="text-sm font-medium">{issue.issue}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-2 md:hidden">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                      PRIORITY_STYLES[issue.priority]
                    )}
                  >
                    {issue.priority}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Started {issue.startedAt}
                  </span>
                </div>
              </div>

              <span
                className={cn(
                  "hidden rounded-full px-2 py-0.5 text-xs font-medium capitalize md:inline-flex md:w-fit",
                  PRIORITY_STYLES[issue.priority]
                )}
              >
                {issue.priority}
              </span>

              <span className="hidden text-sm text-muted-foreground md:block">
                {issue.startedAt}
              </span>

              <span className="text-sm text-muted-foreground">{issue.impact}</span>

              {investigationHref ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full md:w-auto"
                  onClick={() => router.push(investigationHref)}
                >
                  {issue.quickAction}
                </Button>
              ) : (
                <Button variant="outline" size="sm" className="w-full md:w-auto" disabled>
                  {issue.quickAction}
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
