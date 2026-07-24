export interface IRecommendation {
  observation: string;
  possibleRootCause: string;
  confidenceScore: number;
  recommendedAction: string;
}
