/**
 * CSV export module — architecture placeholder.
 * TODO: Implement CSV serialization with engineering unit headers.
 */

export type CsvExportOptions = {
  delimiter: "," | ";";
  includeUnits: boolean;
  includeTimestamp: boolean;
};

export type CsvExportRequest = {
  filename: string;
  headers: string[];
  rows: (string | number)[][];
  options: CsvExportOptions;
};

/** TODO: Implement CSV export */
export function exportToCsv(request: CsvExportRequest): never {
  void request;
  throw new Error("TODO: exportToCsv is not yet implemented.");
}
