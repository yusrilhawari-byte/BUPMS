export const ENGINEERING_SESSION_ROUTE = "/engineering-session";

export const SESSION_STORAGE_KEY = "bupms-engineering-sessions";

export const DEFAULT_PLANT = "Plant A — Utility Boiler House";

export const DEFAULT_AREA = "Boiler House";

export {
  DEFAULT_PLANT_ID,
  DEFAULT_AREA_ID,
  DEFAULT_SHIFT_ID,
} from "@/features/identity";

import type { EngineeringSessionStatus } from "@/features/engineering-session/types";

export const SESSION_STATUS_LABELS: Record<EngineeringSessionStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  approved: "Approved",
  closed: "Closed",
};

export const APPROVAL_PROGRESS_STEPS = [
  { id: "draft", label: "Draft" },
  { id: "submitted", label: "Submitted" },
  { id: "approved", label: "Approved" },
  { id: "closed", label: "Closed" },
] as const;

export const DEMO_OPERATOR = "Operator — Shift A";

export const DEMO_SUPERVISOR = "Supervisor — Utility";

export const DEMO_ENGINEER = "Engineer — Plant A";
