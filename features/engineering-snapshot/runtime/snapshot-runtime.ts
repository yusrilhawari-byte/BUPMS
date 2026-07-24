import type { EngineeringSnapshot } from "@/features/engineering-snapshot/types";

let runtime: {
  activeSnapshotId: string | null;
  lastCommittedSnapshotId: string | null;
} = {
  activeSnapshotId: null,
  lastCommittedSnapshotId: null,
};

export function getSnapshotRuntime() {
  return { ...runtime };
}

export function updateSnapshotRuntime(
  patch: Partial<{ activeSnapshotId: string | null; lastCommittedSnapshotId: string | null }>
) {
  runtime = { ...runtime, ...patch };
  return getSnapshotRuntime();
}

export function touchSnapshot(snapshot: EngineeringSnapshot) {
  updateSnapshotRuntime({ activeSnapshotId: snapshot.id });
}
