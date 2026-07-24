/**
 * FAT regression — evidence policy validation (APP-004L-R1)
 * Run: npx tsx features/engineering-observation/validation/evidence-policy.validation.ts
 */

import {
  classifyObservation,
  isEvidenceRequiredForClassification,
} from "@/features/engineering-observation/constants/evidence-policy";
import { validateObservationValue } from "@/features/engineering-observation/utils/observation-validation";

type Case = {
  name: string;
  variableCode: string;
  variableName: string;
  category?: string;
  dataType: string;
  expectEvidenceRequired: boolean;
  value?: number | string;
};

const numericCases: Case[] = [
  { name: "Steam Pressure", variableCode: "BLR.STEAM.PRESS", variableName: "Steam Pressure", category: "steam", dataType: "number", expectEvidenceRequired: false, value: 1.2 },
  { name: "Steam Temperature", variableCode: "BLR.STEAM.TEMP", variableName: "Steam Temperature", category: "steam", dataType: "number", expectEvidenceRequired: false, value: 194 },
  { name: "Gas Totalizer", variableCode: "GAS.METER.TOTALIZER.VB", variableName: "Base Totalizer (Vb)", category: "fuel", dataType: "number", expectEvidenceRequired: false, value: 12450 },
  { name: "Salt Tank Level", variableCode: "SFT.SALT.LEVEL", variableName: "Salt Tank Level", category: "level", dataType: "percentage", expectEvidenceRequired: false, value: 65 },
  { name: "Hardness", variableCode: "SFT.HARDNESS", variableName: "Softener Hardness", category: "water-quality", dataType: "number", expectEvidenceRequired: false, value: 0.8 },
  { name: "Conductivity", variableCode: "BLR.WQ.COND", variableName: "Conductivity", category: "water-quality", dataType: "number", expectEvidenceRequired: false, value: 2800 },
  { name: "Steam Header Pressure", variableCode: "SH.PRESS", variableName: "Steam Header Pressure", category: "pressure", dataType: "number", expectEvidenceRequired: false, value: 1.15 },
];

const visualCases: Case[] = [
  { name: "Leakage", variableCode: "INSP.LEAK", variableName: "Steam Leakage Finding", category: "safety", dataType: "text", expectEvidenceRequired: true, value: "Leak at trap" },
  { name: "Corrosion", variableCode: "INSP.CORR", variableName: "Corrosion Observed", category: "mechanical", dataType: "text", expectEvidenceRequired: true, value: "Header corrosion" },
  { name: "Broken Gauge", variableCode: "INSP.GAUGE", variableName: "Broken Gauge", category: "instrumentation", dataType: "text", expectEvidenceRequired: true, value: "Cracked glass" },
  { name: "Abnormal Flame", variableCode: "INSP.FLAME", variableName: "Abnormal Flame", category: "combustion", dataType: "text", expectEvidenceRequired: true, value: "Yellow flame" },
];

const abnormalCases: Case[] = [
  { name: "Emergency Trip", variableCode: "BLR.ALM.TRIP", variableName: "Boiler Trip Alarm", category: "alarm", dataType: "boolean", expectEvidenceRequired: true, value: 1 },
];

function runCase(testCase: Case): { pass: boolean; detail: string } {
  const classification = classifyObservation(testCase);
  const evidenceRequired = isEvidenceRequiredForClassification(classification);

  if (evidenceRequired !== testCase.expectEvidenceRequired) {
    return {
      pass: false,
      detail: `classification=${classification}, evidenceRequired=${evidenceRequired}, expected=${testCase.expectEvidenceRequired}`,
    };
  }

  const withoutEvidence = validateObservationValue({
    observedValue: testCase.value ?? null,
    dataType: testCase.dataType,
    required: true,
    editable: true,
    variableCode: testCase.variableCode,
    variableName: testCase.variableName,
    category: testCase.category,
    observationClassification: classification,
    target: null,
    warningLow: null,
    warningHigh: null,
    alarmLow: null,
    alarmHigh: null,
    evidence: [],
    unit: "-",
  });

  if (!testCase.expectEvidenceRequired && !withoutEvidence.valid) {
    return {
      pass: false,
      detail: `expected PASS without photo, got: ${withoutEvidence.messages.join("; ")}`,
    };
  }

  if (testCase.expectEvidenceRequired && withoutEvidence.valid) {
    return {
      pass: false,
      detail: "expected FAIL without evidence, but validation passed",
    };
  }

  if (testCase.expectEvidenceRequired && !withoutEvidence.valid) {
    const withEvidence = validateObservationValue({
      observedValue: testCase.value ?? null,
      dataType: testCase.dataType,
      required: true,
      editable: true,
      variableCode: testCase.variableCode,
      variableName: testCase.variableName,
      category: testCase.category,
      observationClassification: classification,
      target: null,
      warningLow: null,
      warningHigh: null,
      alarmLow: null,
      alarmHigh: null,
      evidence: [{ type: "photo", photoUrl: "/evidence/test.jpg", attachedAt: new Date().toISOString() }],
      unit: "-",
    });

    if (!withEvidence.valid) {
      return {
        pass: false,
        detail: `expected PASS with evidence, got: ${withEvidence.messages.join("; ")}`,
      };
    }
  }

  return { pass: true, detail: `classification=${classification}` };
}

let passed = 0;
let failed = 0;

console.log("=== APP-004L-R1 Evidence Policy FAT Regression ===\n");

for (const testCase of [...numericCases, ...visualCases, ...abnormalCases]) {
  const result = runCase(testCase);
  const status = result.pass ? "PASS" : "FAIL";
  console.log(`${status}  ${testCase.name} — ${result.detail}`);
  if (result.pass) passed += 1;
  else failed += 1;
}

console.log(`\n${passed} passed, ${failed} failed`);

if (failed > 0) {
  process.exit(1);
}
