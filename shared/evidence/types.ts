/**
 * Evidence system type definitions.
 * Prepares interfaces for engineering evidence packages.
 * No implementation yet.
 */

export type EvidenceType =
  | "raw-data"
  | "trend"
  | "calculation"
  | "recommendation"
  | "supporting-document";

export type IEvidenceRawData = {
  id: string;
  type: "raw-data";
  source: string;
  timestamp: string;
  tagName: string;
  value: number;
  unit: string;
};

export type IEvidenceTrend = {
  id: string;
  type: "trend";
  title: string;
  series: { label: string; value: number }[];
  unit: string;
  timeRange: { start: string; end: string };
};

export type IEvidenceCalculation = {
  id: string;
  type: "calculation";
  formulaId: string;
  formulaName: string;
  inputs: Record<string, number>;
  result: number;
  unit: string;
  standardId: string;
};

export type IEvidenceRecommendation = {
  id: string;
  type: "recommendation";
  observation: string;
  rootCause: string;
  confidenceScore: number;
  recommendedAction: string;
  linkedEvidenceIds: string[];
};

export type IEvidenceDocument = {
  id: string;
  type: "supporting-document";
  title: string;
  format: "pdf" | "excel" | "image" | "text";
  url: string | null;
  description: string;
};

export type IEvidenceItem =
  | IEvidenceRawData
  | IEvidenceTrend
  | IEvidenceCalculation
  | IEvidenceRecommendation
  | IEvidenceDocument;

export type IEvidencePackage = {
  id: string;
  title: string;
  createdAt: string;
  module: string;
  items: IEvidenceItem[];
  /** Placeholder for future PDF export reference */
  pdfExportId: string | null;
  /** Placeholder for future Excel export reference */
  excelExportId: string | null;
};
