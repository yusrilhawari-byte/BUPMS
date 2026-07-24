import { REPORT_TYPE_LABELS } from "@/features/report-export/constants";
import type { ExportReportType } from "@/features/report-export/types";

export function nowIso(): string {
  return new Date().toISOString();
}

export function buildFileName(reportType: ExportReportType, reportId: string, ext: string): string {
  const slug = REPORT_TYPE_LABELS[reportType].toLowerCase().replace(/\s+/g, "-");
  const id = reportId.slice(0, 12);
  const date = new Date().toISOString().slice(0, 10);
  return `bupms-${slug}-${id}-${date}.${ext}`;
}

export function flattenObject(
  obj: Record<string, unknown>,
  prefix = ""
): Array<{ label: string; value: string }> {
  const rows: Array<{ label: string; value: string }> = [];

  for (const [key, value] of Object.entries(obj)) {
    const label = prefix ? `${prefix}.${key}` : key;
    if (value == null) {
      rows.push({ label, value: "—" });
    } else if (typeof value === "object" && !Array.isArray(value)) {
      rows.push(...flattenObject(value as Record<string, unknown>, label));
    } else if (Array.isArray(value)) {
      rows.push({ label, value: `[${value.length} items]` });
    } else {
      rows.push({ label, value: String(value) });
    }
  }

  return rows;
}

export function triggerBrowserDownload(content: string, fileName: string, mimeType: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function escapeCsvValue(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function rowsToCsv(headers: string[], rows: string[][]): string {
  const lines = [headers.map(escapeCsvValue).join(",")];
  for (const row of rows) {
    lines.push(row.map((cell) => escapeCsvValue(String(cell ?? ""))).join(","));
  }
  return lines.join("\n");
}
