/**
 * PDF export module — architecture placeholder.
 * TODO: Implement PDF generation using a library (e.g. @react-pdf/renderer or pdfkit).
 */

export type PdfExportOptions = {
  pageSize: "A4" | "Letter";
  orientation: "portrait" | "landscape";
  includeEvidence: boolean;
  includeFormulas: boolean;
};

export type PdfExportRequest = {
  title: string;
  sections: { heading: string; content: string }[];
  options: PdfExportOptions;
};

/** TODO: Implement PDF export */
export function exportToPdf(request: PdfExportRequest): never {
  void request;
  throw new Error("TODO: exportToPdf is not yet implemented.");
}
