import { generateId } from "@/lib/core/utils/id";
import type {
  DigitalEquipment,
  SynchronizationRecord,
  SynchronizationSummary,
  TwinSynchronizedState,
} from "@/features/digital-twin/types/twin.types";
import type { PlantComponentSource } from "@/features/digital-twin/types/twin.types";
import { clamp } from "@/features/digital-twin/shared/twin-state.mapper";

const SYNC_FIELDS: (keyof TwinSynchronizedState)[] = [
  "status",
  "health",
  "confidence",
  "recommendation",
  "prediction",
  "decision",
  "optimization",
];

/** Synchronizes a single field between source and twin. */
function syncField(
  equipmentId: string,
  field: keyof TwinSynchronizedState,
  sourceValue: string | number | null,
  twinValue: string | number | null
): SynchronizationRecord {
  const synchronized = sourceValue === twinValue;
  return { equipmentId, field, sourceValue, twinValue, synchronized };
}

/** Synchronizes twin equipment state from plant component sources. */
export function synchronizeEquipmentState(
  equipment: DigitalEquipment[],
  sources: PlantComponentSource[]
): SynchronizationSummary {
  const records: SynchronizationRecord[] = [];
  const sourceMap = new Map(sources.map((s) => [s.code, s]));

  for (const twin of equipment) {
    const source = sourceMap.get(twin.sourcePlantCode);
    if (!source) continue;

    const sourceState = {
      status: source.status,
      health: source.health,
      confidence: source.confidence,
      recommendation: source.intelligence.recommendation,
      prediction: source.intelligence.prediction,
      decision: source.intelligence.decision,
      optimization: source.intelligence.optimization,
    };

    for (const field of SYNC_FIELDS) {
      records.push(
        syncField(twin.id, field, sourceState[field], twin.state[field])
      );
    }
  }

  const fieldsSynced = records.filter((r) => r.synchronized).length;
  const totalFields = records.length;
  const syncRate = totalFields > 0 ? clamp(fieldsSynced / totalFields, 0, 1) : 1;

  return {
    records,
    syncRate,
    fieldsSynced,
    totalFields,
    lastSyncTimestamp: new Date().toISOString(),
  };
}

/** Re-synchronizes equipment twins in-place from sources (mirrors plant state). */
export function resynchronizeEquipment(
  equipment: DigitalEquipment[],
  sources: PlantComponentSource[]
): DigitalEquipment[] {
  const sourceMap = new Map(sources.map((s) => [s.code, s]));

  return equipment.map((twin) => {
    const source = sourceMap.get(twin.sourcePlantCode);
    if (!source) return twin;

    return {
      ...twin,
      state: {
        status: source.status,
        health: source.health,
        confidence: source.confidence,
        recommendation: source.intelligence.recommendation,
        prediction: source.intelligence.prediction,
        decision: source.intelligence.decision,
        optimization: source.intelligence.optimization,
      },
    };
  });
}

export const stateSyncEngine = {
  synchronize: synchronizeEquipmentState,
  resynchronize: resynchronizeEquipment,
};
