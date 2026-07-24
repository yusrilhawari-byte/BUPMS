import type { SnapshotStatus } from "@/features/engineering-snapshot/types";

export const SNAPSHOT_STORAGE_KEY = "bupms-engineering-snapshot-v1";

export const SNAPSHOT_ROUTES = {
  hub: "/snapshots",
} as const;

export const SNAPSHOT_PERMISSIONS = {
  read: "snapshot.read",
  create: "snapshot.create",
  commit: "snapshot.commit",
  manage: "snapshot.manage",
} as const;

export const SNAPSHOT_STATUS_LABELS: Record<SnapshotStatus, string> = {
  draft: "Draft",
  building: "Building",
  completed: "Completed",
  validated: "Validated",
  committed: "Committed",
  archived: "Archived",
};

export const SNAPSHOT_STATUS_COLORS: Record<SnapshotStatus, string> = {
  draft: "bg-slate-100 text-slate-700 border-slate-200",
  building: "bg-sky-100 text-sky-700 border-sky-200",
  completed: "bg-indigo-100 text-indigo-700 border-indigo-200",
  validated: "bg-violet-100 text-violet-700 border-violet-200",
  committed: "bg-emerald-100 text-emerald-700 border-emerald-200",
  archived: "bg-gray-100 text-gray-500 border-gray-200",
};

/** Pipeline MUST consume only committed snapshots. */
export const PIPELINE_ELIGIBLE_SNAPSHOT_STATUS: SnapshotStatus = "committed";

export const IMMUTABLE_SNAPSHOT_STATUSES: SnapshotStatus[] = ["committed", "archived"];

/** Max timestamp spread (ms) for observation consistency within one snapshot. */
export const SNAPSHOT_TIMESTAMP_TOLERANCE_MS = 8 * 60 * 60 * 1000;
