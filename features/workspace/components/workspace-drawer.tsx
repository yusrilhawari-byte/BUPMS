"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import type { WorkspaceDrawerData } from "@/features/workspace/types";
import { WORKSPACE_DRAWER_TYPE_LABELS } from "@/features/workspace/types";
import { cn } from "@/lib/utils";

type WorkspaceDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: WorkspaceDrawerData;
  onExport?: () => void;
  className?: string;
};

export function WorkspaceDrawer({
  open,
  onOpenChange,
  data,
  onExport,
  className,
}: WorkspaceDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={cn("w-full overflow-y-auto sm:max-w-md", className)}
      >
        <SheetHeader className="border-b border-border/70 pb-4">
          <SheetTitle>{data.title}</SheetTitle>
          {data.subtitle ? (
            <SheetDescription>{data.subtitle}</SheetDescription>
          ) : null}
        </SheetHeader>

        <div className="space-y-5 py-4">
          {data.sections.map((section, index) => (
            <div key={`${section.type}-${index}`}>
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {WORKSPACE_DRAWER_TYPE_LABELS[section.type]}
                </Badge>
                <h3 className="text-sm font-medium">{section.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {section.content}
              </p>
              {index < data.sections.length - 1 ? (
                <Separator className="mt-4" />
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-auto border-t border-border/70 pt-4">
          <Button className="w-full" onClick={onExport}>
            <Download />
            Export Insight Package
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
