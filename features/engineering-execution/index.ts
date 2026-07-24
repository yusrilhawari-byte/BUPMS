// Components
export {
  ExecutionCard,
  ExecutionStatusBadge,
  PipelineTimeline,
  ExecutionJournalPanel,
  StageProgress,
  ExecutionDetail,
} from "./components";

// Pages
export { ExecutionHubPage } from "./pages/execution-hub-page";

// Services — Public API
export { engineeringExecutionService } from "./services";

// Runtime
export { getExecutionRuntime, updateExecutionRuntime } from "./runtime/execution-runtime";

// Bridges
export { triggerExecutionFromSnapshot } from "./bridges/snapshot-bridge";

// Hooks
export { useEngineeringExecution } from "./hooks";

// Builders
export { buildExecution, buildExecutionJournal, sealJournal } from "./builders";

// Orchestrator
export { runPipelineOrchestrator, runPipelineFromPause } from "./orchestrator/execution-orchestrator";

// Adapters — live engine integration
export {
  ADAPTER_REGISTRY,
  executeAdapter,
  getStageAdapter,
  createEmptyExecutionResult,
  mergeExecutionResults,
} from "./adapters/adapter-registry";

// Constants
export * from "./constants";

// Types
export * from "./types";
export * from "./types/execution-result";

// Utils
export { nowIso, durationMs } from "./utils";

// Validators
export { validateCreateExecution } from "./validators";
