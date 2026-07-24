/**
 * Legacy export — pipeline dispatch now routes through adapter registry.
 * @deprecated Use executeAdapter from adapter-registry directly.
 */
export {
  executeAdapter as dispatchPipelineStage,
  getStageAdapter,
  ADAPTER_REGISTRY,
} from "@/features/engineering-execution/adapters/adapter-registry";

export type { AdapterResult as StageDispatchResult } from "@/features/engineering-execution/adapters/shared/adapter-types";
