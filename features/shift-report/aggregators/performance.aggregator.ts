import type { ShiftEngineeringSummary, ShiftReportBuildInput } from "@/features/shift-report/types";
import { average, parseNumeric } from "@/features/shift-report/utils";

export function aggregateShiftEngineeringSummary(
  input: ShiftReportBuildInput
): ShiftEngineeringSummary {
  const { executionResults, analysisReports } = input;

  const healthScores = analysisReports.map((r) => r.plantHealth.score);
  const confidenceScores = analysisReports.map((r) => r.confidenceScore);

  const efficiencyValues = analysisReports
    .map((r) => parseNumeric(r.boilerEfficiency))
    .filter((v): v is number => v !== null);

  const steamPressureValues = analysisReports
    .map((r) => parseNumeric(r.steamPressureStatus.detail))
    .filter((v): v is number => v !== null);

  const fuelValues = analysisReports
    .map((r) => parseNumeric(r.fuelConsumptionStatus.detail))
    .filter((v): v is number => v !== null);

  const waterValues = analysisReports
    .map((r) => parseNumeric(r.waterTreatmentStatus.detail))
    .filter((v): v is number => v !== null);

  const tempFromResults = executionResults
    .flatMap((r) => r.calculationReport?.results ?? [])
    .filter((c) => c.formulaName.toLowerCase().includes("temperature"))
    .map((c) => c.value);

  return {
    averagePlantHealth: Math.round(average(healthScores)),
    averageBoilerEfficiency:
      efficiencyValues.length > 0 ? Math.round(average(efficiencyValues) * 10) / 10 : null,
    averageSteamPressure:
      steamPressureValues.length > 0 ? `${average(steamPressureValues).toFixed(1)} MPa` : null,
    averageSteamTemperature:
      tempFromResults.length > 0 ? `${average(tempFromResults).toFixed(1)} °C` : null,
    averageFuelConsumption:
      fuelValues.length > 0 ? `${average(fuelValues).toFixed(1)} Nm3/h` : null,
    averageWaterQuality:
      waterValues.length > 0 ? `${average(waterValues).toFixed(1)}` : null,
    averageConfidence: Math.round(average(confidenceScores) * 100) / 100,
  };
}
