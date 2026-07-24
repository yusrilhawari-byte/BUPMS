import type { EvidenceType, ObservationStatus } from "@/features/engineering-observation/types";

export const OBSERVATION_STORAGE_KEY = "bupms-engineering-observation-v1";

export const OBSERVATION_ROUTES = {
  hub: "/observations",
  session: (missionId: string) => `/observations?mission=${missionId}`,
} as const;

export const OBSERVATION_PERMISSIONS = {
  read: "observation.read",
  create: "observation.create",
  commit: "observation.commit",
  manage: "observation.manage",
} as const;

export const OBSERVATION_STATUS_LABELS: Record<ObservationStatus, string> = {
  draft: "Draft",
  validated: "Validated",
  committed: "Committed",
  rejected: "Rejected",
  archived: "Archived",
};

export const OBSERVATION_STATUS_COLORS: Record<ObservationStatus, string> = {
  draft: "bg-slate-100 text-slate-700 border-slate-200",
  validated: "bg-sky-100 text-sky-700 border-sky-200",
  committed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  rejected: "bg-rose-100 text-rose-700 border-rose-200",
  archived: "bg-gray-100 text-gray-500 border-gray-200",
};

export const EVIDENCE_TYPE_LABELS: Record<EvidenceType, string> = {
  photo: "Photo",
  comment: "Comment",
  "manual-reading": "Manual Reading",
  "laboratory-result": "Laboratory Result",
};

/** Only committed observations may enter the Engineering Pipeline. */
export const PIPELINE_ELIGIBLE_STATUS: ObservationStatus = "committed";

export const IMMUTABLE_STATUSES: ObservationStatus[] = ["committed", "archived"];

export {
  classifyObservation,
  isEvidenceRequiredForClassification,
  resolveEvidenceRequired,
} from "./evidence-policy";
