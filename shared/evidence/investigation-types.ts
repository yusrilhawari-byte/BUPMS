/**
 * Investigation evidence package for end-to-end supervisor workflow.
 */

export type IRelatedParameter = {
  name: string;
  value: string;
  unit: string;
  status?: "normal" | "warning" | "critical";
};

export type IInvestigationEvidence = {
  id: string;
  issueId: string;
  title: string;
  equipmentName: string;
  module: string;
  createdAt: string;
  observation: string;
  relatedParameters: IRelatedParameter[];
  engineeringExplanation: string;
  businessImpact: string;
  recommendation: string;
  confidenceScore: number;
};
