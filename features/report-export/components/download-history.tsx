import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REPORT_TYPE_LABELS } from "@/features/report-export/constants";
import { ExportStatus } from "@/features/report-export/components/export-status";
import type { ExportPackage } from "@/features/report-export/types";

type DownloadHistoryProps = {
  exports: ExportPackage[];
};

export function DownloadHistory({ exports }: DownloadHistoryProps) {
  return (
    <Card className="rounded-xl border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Download History</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {exports.length === 0 ? (
          <p className="text-sm text-muted-foreground">No exports yet.</p>
        ) : (
          exports.slice(0, 12).map((item) => (
            <div
              key={item.exportId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/40 px-3 py-2 text-xs"
            >
              <div>
                <p className="font-medium">{REPORT_TYPE_LABELS[item.reportType]}</p>
                <p className="text-muted-foreground">
                  {item.fileName} · {item.generatedBy}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ExportStatus status={item.status} />
                <span className="text-muted-foreground">
                  {new Date(item.generatedAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
