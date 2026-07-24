export type {
  EvidenceType,
  IEvidenceCalculation,
  IEvidenceDocument,
  IEvidenceItem,
  IEvidencePackage,
  IEvidenceRawData,
  IEvidenceRecommendation,
  IEvidenceTrend,
} from "./types";

export type {
  IInvestigationEvidence,
  IRelatedParameter,
} from "./investigation-types";

export type { IEngineeringCapabilityEvidence } from "./capability-evidence-types";
export { isEngineeringCapabilityEvidence } from "./capability-evidence-types";

export type { ICorrelationEvidence } from "./correlation-evidence-types";
export { isCorrelationEvidence } from "./correlation-evidence-types";

export { EvidenceDrawer } from "./components/evidence-drawer";
export type { EvidenceDrawerContent } from "./components/evidence-drawer";

export {
  BOILER_O2_INVESTIGATION,
  getInvestigationByIssueId,
  INVESTIGATION_PACKAGES,
} from "./data/boiler-investigation";
