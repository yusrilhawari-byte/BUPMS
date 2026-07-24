/**
 * @deprecated Use platform-integration orchestrator directly.
 * Re-exports for backward compatibility.
 */

export {
  getMissionControlPipelineOrchestrator as getMissionControlPipeline,
  refreshMissionControlPipelineOrchestrator as refreshMissionControlPipeline,
  getMissionControlPipelineLastUpdate as getMissionControlLastUpdate,
  getMissionControlEvidenceSnapshot,
  type MissionControlPipelineResult,
  type MissionControlEvidenceTab,
} from "@/features/platform-integration/services/mission-control-pipeline-orchestrator.service";
