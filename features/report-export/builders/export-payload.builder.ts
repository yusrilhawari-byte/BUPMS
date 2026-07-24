import type {
  CsvExportPayload,
  ExcelExportPayload,
  JsonExportPayload,
  PdfExportPayload,
  PrintExportPayload,
  ResolvedReport,
} from "@/features/report-export/types";
import { buildFileName, flattenObject, nowIso, rowsToCsv } from "@/features/report-export/utils";

function buildSections(resolved: ResolvedReport): PdfExportPayload["sections"] {
  const data = resolved.data;

  if (resolved.reportType === "operator-analysis" && data && typeof data === "object") {
    const report = data as Record<string, unknown>;
    const sections: PdfExportPayload["sections"] = [
      {
        heading: "Plant Health",
        rows: flattenObject((report.plantHealth as Record<string, unknown>) ?? {}),
      },
      {
        heading: "Summary",
        rows: [
          { label: "Overall Status", value: String(report.overallStatus ?? "—") },
          { label: "Confidence", value: String(report.confidenceScore ?? "—") },
          { label: "Execution Success", value: String(report.executionSuccess ?? "—") },
        ],
      },
    ];
    return sections;
  }

  if (resolved.reportType === "system-validation" && data && typeof data === "object") {
    const validation = data as Record<string, unknown>;
    const modules = (validation.moduleResults as Array<Record<string, unknown>>) ?? [];
    return [
      {
        heading: "Overview",
        rows: [
          { label: "Overall Score", value: String(validation.overallScore ?? "—") },
          { label: "Status", value: String(validation.overallStatus ?? "—") },
          { label: "Summary", value: String(validation.summary ?? "—") },
        ],
      },
      {
        heading: "Module Results",
        rows: modules.map((m) => ({
          label: String(m.moduleName ?? "Module"),
          value: `${m.score ?? 0}% · ${m.status ?? "—"}`,
        })),
      },
    ];
  }

  const topLevel =
    data && typeof data === "object" && !Array.isArray(data)
      ? flattenObject(data as Record<string, unknown>).slice(0, 40)
      : [{ label: "content", value: JSON.stringify(data) }];

  return [{ heading: "Report Data", rows: topLevel }];
}

export function buildPdfPayload(resolved: ResolvedReport): PdfExportPayload {
  return {
    format: "pdf",
    title: resolved.title,
    subtitle: resolved.subtitle,
    sections: buildSections(resolved),
    generatedAt: nowIso(),
    metadata: resolved.metadata,
  };
}

export function buildExcelPayload(resolved: ResolvedReport): ExcelExportPayload {
  const sections = buildSections(resolved);
  const sheets = sections.map((section) => ({
    name: section.heading.slice(0, 31),
    headers: ["Field", "Value"],
    rows: section.rows.map((r) => [r.label, r.value]),
  }));

  if (resolved.reportType === "live-dashboard" && resolved.data && typeof resolved.data === "object") {
    const dashboard = resolved.data as Record<string, unknown>;
    const widgets = (dashboard.widgets as Array<Record<string, unknown>>) ?? [];
    sheets.push({
      name: "Widgets",
      headers: ["Widget", "Value", "Status"],
      rows: widgets.map((w) => [String(w.title), String(w.value), String(w.status)]),
    });
  }

  return {
    format: "excel",
    workbookTitle: resolved.title,
    sheets,
    generatedAt: nowIso(),
    metadata: resolved.metadata,
  };
}

export function buildCsvPayload(resolved: ResolvedReport): CsvExportPayload {
  const sections = buildSections(resolved);
  const headers = ["Section", "Field", "Value"];
  const rows: string[][] = [];

  for (const section of sections) {
    for (const row of section.rows) {
      rows.push([section.heading, row.label, row.value]);
    }
  }

  return {
    format: "csv",
    fileName: buildFileName(resolved.reportType, resolved.reportId, "csv"),
    headers,
    rows,
    generatedAt: nowIso(),
    metadata: resolved.metadata,
  };
}

export function buildJsonPayload(resolved: ResolvedReport): JsonExportPayload {
  return {
    format: "json",
    data: resolved.data,
    generatedAt: nowIso(),
    metadata: resolved.metadata,
  };
}

export function buildPrintPayload(resolved: ResolvedReport): PrintExportPayload {
  const sections = buildSections(resolved);
  const htmlSections = sections
    .map(
      (section) =>
        `<section><h2>${section.heading}</h2><table>${section.rows
          .map((r) => `<tr><th>${r.label}</th><td>${r.value}</td></tr>`)
          .join("")}</table></section>`
    )
    .join("");

  return {
    format: "print",
    title: resolved.title,
    html: `<article><h1>${resolved.title}</h1><p>${resolved.subtitle}</p>${htmlSections}</article>`,
    generatedAt: nowIso(),
    metadata: resolved.metadata,
  };
}

export function serializeCsvPayload(payload: CsvExportPayload): string {
  return rowsToCsv(payload.headers, payload.rows);
}

export function serializeJsonPayload(payload: JsonExportPayload): string {
  return JSON.stringify({ data: payload.data, metadata: payload.metadata, generatedAt: payload.generatedAt }, null, 2);
}

export function serializeExcelPayload(payload: ExcelExportPayload): string {
  const lines: string[] = [`# ${payload.workbookTitle}`];
  for (const sheet of payload.sheets) {
    lines.push(`\n## Sheet: ${sheet.name}`);
    lines.push(sheet.headers.join("\t"));
    for (const row of sheet.rows) {
      lines.push(row.join("\t"));
    }
  }
  return lines.join("\n");
}

export function serializePdfPayload(payload: PdfExportPayload): string {
  const lines = [`${payload.title}`, payload.subtitle, ""];
  for (const section of payload.sections) {
    lines.push(`## ${section.heading}`);
    for (const row of section.rows) {
      lines.push(`${row.label}: ${row.value}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}
