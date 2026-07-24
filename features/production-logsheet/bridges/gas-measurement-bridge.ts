import {
  calculateLogsheetGasValues,
  isGasTotalizerSubmission,
} from "@/features/engineering-gas-measurement/integration/logsheet-gas-calculator";
import { resolveGasMeasurementConfig } from "@/features/engineering-gas-measurement/config/gas-measurement-config";
import { engineeringObservationService } from "@/features/engineering-observation/services";
import { recordCommittedObservationInSnapshot } from "@/features/engineering-snapshot/bridges/observation-bridge";
import type { ObservationSubmissionContext } from "@/features/production-logsheet/bridges/observation-bridge";
import type { InspectionMission, InspectionMissionItem } from "@/features/production-logsheet/types";
import { SEED_IDS } from "@/features/master-data/repositories/master-data-seed";

const STEAM_FLOW_VARIABLE_CODE = "BLR.STEAM.FLOW";

function resolveSteamProductionTonPerH(mission: InspectionMission | undefined): number | undefined {
  if (!mission) return undefined;
  const steamItem = mission.items.find(
    (item) =>
      item.variableCode === STEAM_FLOW_VARIABLE_CODE &&
      item.currentValue !== null &&
      typeof item.currentValue === "number"
  );
  return steamItem?.currentValue as number | undefined;
}

/** Auto-calculates gas KPIs when operator submits base totalizer reading. */
export function processGasTotalizerSubmission(
  item: InspectionMissionItem,
  value: number,
  context: ObservationSubmissionContext,
  plantId: string = SEED_IDS.plantA,
  mission?: InspectionMission
): string[] {
  if (!isGasTotalizerSubmission(item.variableCode) || typeof value !== "number") {
    return [];
  }

  const config = resolveGasMeasurementConfig(plantId);
  const steamProductionTonPerH = resolveSteamProductionTonPerH(mission);

  const result = calculateLogsheetGasValues({
    plantId,
    equipmentId: context.equipmentId,
    currentTotalizer: value,
    intervalHours: config.timeIntervalHours,
    steamProductionTonPerH,
    timestamp: new Date().toISOString(),
  });

  for (const calculated of result.calculatedValues) {
    const draft = engineeringObservationService.createObservation({
      missionId: context.missionId,
      checkpointId: context.checkpointId ?? null,
      routeId: context.routeId ?? null,
      equipmentId: context.equipmentId,
      variableId: calculated.variableCode,
      variableCode: calculated.variableCode,
      variableName: calculated.variableName,
      observedValue: calculated.value,
      unit: calculated.unit,
      dataType: "number",
      observedBy: context.userId,
      observedByName: context.userName,
      shift: context.shift,
      collectionMethod: "Calculated",
      samplingStrategy: "Automatic Collection",
      evidenceRequired: false,
      editable: false,
      required: false,
      target: null,
      warningLow: null,
      warningHigh: null,
      alarmLow: null,
      alarmHigh: null,
      comment: null,
      metadata: {
        source: "Fuel Consumption Engine",
        formula: calculated.formula,
        evidenceChainId: result.evidenceChainId,
        parentVariableCode: item.variableCode,
        ...(calculated.validationWarnings.length > 0
          ? { validationWarnings: calculated.validationWarnings.join("; ") }
          : {}),
      },
    });
    engineeringObservationService.validateObservation(draft.id);
    const committed = engineeringObservationService.commitObservation(draft.id);
    recordCommittedObservationInSnapshot(committed);
  }

  return result.validationWarnings;
}
