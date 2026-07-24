/**
 * Generates combustion capability modules from template.
 * Run: node scripts/generate-combustion-capabilities.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "features", "engineering-disciplines", "combustion", "capabilities");

const caps = [
  {
    id: "combustion-efficiency",
    pascal: "CombustionEfficiency",
    title: "Combustion Efficiency Analysis",
    unit: "%",
    category: "combustion",
    ref: "ASME PTC 4 · NFPA 85",
    direction: "higher-is-better",
    excellent: 97, normal: 96, warning: 94, critical: 92,
    actual: 94.2, target: 96,
    inputs: [
      { key: "fuelInput", name: "Fuel Energy Input", value: 42892, unit: "kJ/kg" },
      { key: "usefulHeat", name: "Useful Heat Output", value: 40380, unit: "kJ/kg" },
      { key: "flueGasLoss", name: "Flue Gas Loss", value: 5.8, unit: "%" },
      { key: "boilerLoad", name: "Boiler Load", value: 95.1, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "η_comb = (Useful Heat / Fuel Input) × 100",
    metricKey: "combustionEfficiency",
    interpretation: "Combustion efficiency below target indicates fuel energy not fully converted to useful heat.",
  },
  {
    id: "excess-air",
    pascal: "ExcessAir",
    title: "Excess Air Analysis",
    unit: "%",
    category: "combustion",
    ref: "ASME PTC 4 · Burner OEM Manual",
    direction: "lower-is-better",
    excellent: 15, normal: 20, warning: 25, critical: 30,
    actual: 28.4, target: 20,
    inputs: [
      { key: "o2Measured", name: "Measured O₂", value: 4.2, unit: "%" },
      { key: "o2Target", name: "Target O₂", value: 3.5, unit: "%" },
      { key: "airFlow", name: "Combustion Air Flow", value: 12500, unit: "Nm³/h" },
      { key: "fuelFlow", name: "Fuel Flow", value: 2680, unit: "Nm³/h" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "EA = ((O₂_measured / (21 - O₂_measured)) / (O₂_stoich / (21 - O₂_stoich)) - 1) × 100",
    metricKey: "excessAirPercent",
    interpretation: "Elevated excess air increases flue gas mass flow and stack heat loss without proportional steam gain.",
  },
  {
    id: "oxygen",
    pascal: "Oxygen",
    title: "O₂ Analysis",
    unit: "%",
    category: "combustion",
    ref: "NFPA 85 · Burner Control Setpoint",
    direction: "lower-is-better",
    excellent: 3.0, normal: 3.5, warning: 4.0, critical: 5.0,
    actual: 4.2, target: 3.5,
    inputs: [
      { key: "o2Measured", name: "Flue Gas O₂", value: 4.2, unit: "%" },
      { key: "o2Target", name: "Target O₂", value: 3.5, unit: "%" },
      { key: "stackTemperature", name: "Stack Temperature", value: 218, unit: "°C" },
      { key: "boilerLoad", name: "Boiler Load", value: 95.1, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "O₂ deviation = O₂_measured - O₂_target",
    metricKey: "o2Percent",
    interpretation: "O₂ above setpoint confirms excess combustion air contributing to efficiency loss.",
  },
  {
    id: "carbon-dioxide",
    pascal: "CarbonDioxide",
    title: "CO₂ Analysis",
    unit: "%",
    category: "combustion",
    ref: "ASME PTC 4 · Combustion Stoichiometry",
    direction: "higher-is-better",
    excellent: 11.5, normal: 11.0, warning: 10.5, critical: 10.0,
    actual: 10.2, target: 11.0,
    inputs: [
      { key: "co2Measured", name: "Flue Gas CO₂", value: 10.2, unit: "%" },
      { key: "co2Target", name: "Target CO₂", value: 11.0, unit: "%" },
      { key: "o2Measured", name: "Flue Gas O₂", value: 4.2, unit: "%" },
      { key: "boilerLoad", name: "Boiler Load", value: 95.1, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "CO₂ deviation = CO₂_measured - CO₂_target",
    metricKey: "co2Percent",
    interpretation: "CO₂ below target with elevated O₂ indicates dilution from excess air rather than incomplete combustion.",
  },
  {
    id: "carbon-monoxide",
    pascal: "CarbonMonoxide",
    title: "CO Analysis",
    unit: "ppm",
    category: "combustion",
    ref: "NFPA 85 · EPA Combustion Guidelines",
    direction: "lower-is-better",
    excellent: 15, normal: 25, warning: 40, critical: 100,
    actual: 45, target: 25,
    inputs: [
      { key: "coMeasured", name: "Flue Gas CO", value: 45, unit: "ppm" },
      { key: "coTarget", name: "Target CO", value: 25, unit: "ppm" },
      { key: "o2Measured", name: "Flue Gas O₂", value: 4.2, unit: "%" },
      { key: "burnerLoad", name: "Burner Load", value: 95.1, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "CO deviation = CO_measured - CO_target",
    metricKey: "coPpm",
    interpretation: "Elevated CO indicates incomplete combustion or localized flame impingement requiring burner inspection.",
  },
  {
    id: "flue-gas-loss",
    pascal: "FlueGasLoss",
    title: "Flue Gas Loss Analysis",
    unit: "%",
    category: "combustion",
    ref: "ASME PTC 4 · Siegert Method",
    direction: "lower-is-better",
    excellent: 4.0, normal: 4.5, warning: 5.5, critical: 6.5,
    actual: 5.8, target: 4.5,
    inputs: [
      { key: "stackTemperature", name: "Stack Temperature", value: 218, unit: "°C" },
      { key: "ambientTemperature", name: "Ambient Temperature", value: 32, unit: "°C" },
      { key: "excessAir", name: "Excess Air", value: 28.4, unit: "%" },
      { key: "co2Measured", name: "Flue Gas CO₂", value: 10.2, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "L_fg = f(T_stack, T_ambient, excess air, CO₂)",
    metricKey: "flueGasLossPercent",
    interpretation: "Flue gas loss above target confirms heat exiting via stack rather than transferred to steam.",
  },
  {
    id: "stack-loss",
    pascal: "StackLoss",
    title: "Stack Heat Loss Analysis",
    unit: "%",
    category: "combustion",
    ref: "ASME PTC 4 · Heat Balance",
    direction: "lower-is-better",
    excellent: 2.5, normal: 3.0, warning: 4.0, critical: 5.0,
    actual: 4.2, target: 3.0,
    inputs: [
      { key: "stackTemperature", name: "Stack Temperature", value: 218, unit: "°C" },
      { key: "ambientTemperature", name: "Ambient Temperature", value: 32, unit: "°C" },
      { key: "flueGasFlow", name: "Flue Gas Flow", value: 18500, unit: "Nm³/h" },
      { key: "fuelInput", name: "Fuel Energy Input", value: 160000, unit: "kJ/h" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "L_stack = (ṁ_fg × Cp × ΔT) / Q_fuel × 100",
    metricKey: "stackLossPercent",
    interpretation: "Stack heat loss elevated due to high flue gas temperature and excess air volume.",
  },
  {
    id: "burner-performance",
    pascal: "BurnerPerformance",
    title: "Burner Performance Analysis",
    unit: "index",
    category: "combustion",
    ref: "Burner OEM Performance Curve",
    direction: "higher-is-better",
    excellent: 92, normal: 90, warning: 85, critical: 80,
    actual: 82, target: 90,
    inputs: [
      { key: "turndownRatio", name: "Turndown Ratio", value: 4.2, unit: ":1" },
      { key: "flameStability", name: "Flame Stability Index", value: 78, unit: "%" },
      { key: "ignitionReliability", name: "Ignition Reliability", value: 96, unit: "%" },
      { key: "airFuelRatio", name: "Air-Fuel Ratio Deviation", value: 8.2, unit: "%" },
      { key: "operatingHours", name: "Operating Hours", value: 8, unit: "h" },
    ],
    formula: "BPI = weighted(flame stability, turndown, ignition, air-fuel ratio)",
    metricKey: "burnerPerformanceIndex",
    interpretation: "Burner performance below target suggests combustion tuning or mechanical inspection required.",
  },
];

function pascalToScreaming(s) {
  return s.replace(/([A-Z])/g, "_$1").replace(/^_/, "").toUpperCase();
}

function statusType(cap) {
  return `${cap.pascal}Status`;
}

function genMetadata(cap) {
  return `export const ${pascalToScreaming(cap.pascal)}_METADATA = {
  id: "${cap.id}",
  title: "${cap.title}",
  engineeringDescription: "${cap.interpretation}",
  businessDescription: "Quantifies ${cap.title.toLowerCase()} against engineering targets for combustion intelligence.",
  engineeringReference: "${cap.ref}",
  engineeringOwner: "Combustion Engineering Team",
  unit: "${cap.unit}",
  displayPrecision: ${cap.unit === "ppm" ? 0 : cap.unit === "index" ? 0 : 1},
  category: "${cap.category}",
} as const;

export type ${cap.pascal}Metadata = typeof ${pascalToScreaming(cap.pascal)}_METADATA;
`;
}

function genVariables(cap) {
  const vars = cap.inputs.map(i => `  ${i.key}: { name: "${i.name}", value: ${i.value}, unit: "${i.unit}", description: "Engineering input for ${cap.title}." },`).join("\n");
  return `export type EngineeringVariable = { name: string; value: number; unit: string; description: string; };

export type ${cap.pascal}Variables = {
${cap.inputs.map(i => `  ${i.key}: EngineeringVariable;`).join("\n")}
};

export const ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT: ${cap.pascal}Variables = {
${vars}
};
`;
}

function genThresholds(cap) {
  const isHigher = cap.direction === "higher-is-better";
  return `export type ${statusType(cap)} = "excellent" | "normal" | "warning" | "critical";

export type ${cap.pascal}Thresholds = {
  excellent: number; normal: number; warning: number; critical: number;
  direction: "${cap.direction}";
  statusLabels: Record<${statusType(cap)}, string>;
};

export const ${pascalToScreaming(cap.pascal)}_THRESHOLDS: ${cap.pascal}Thresholds = {
  excellent: ${cap.excellent}, normal: ${cap.normal}, warning: ${cap.warning}, critical: ${cap.critical},
  direction: "${cap.direction}",
  statusLabels: { excellent: "Excellent", normal: "Normal", warning: "Warning", critical: "Critical" },
};

export type KpiHealthStatus = "healthy" | "warning" | "critical";
export function toKpiHealthStatus(status: ${statusType(cap)}): KpiHealthStatus {
  if (status === "critical") return "critical";
  if (status === "warning") return "warning";
  return "healthy";
}
`;
}

function genFormula(cap) {
  const isHigher = cap.direction === "higher-is-better";
  const evalFn = isHigher ? `
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < normal) return "normal";
  return "excellent";` : `
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > normal) return "normal";
  return "excellent";`;

  const metricExpr = cap.id === "combustion-efficiency"
    ? `(variables.usefulHeat.value / variables.fuelInput.value) * 100`
    : cap.id === "excess-air"
    ? `((variables.o2Measured.value / (21 - variables.o2Measured.value)) / (3.5 / (21 - 3.5)) - 1) * 100`
    : cap.id === "oxygen"
    ? `variables.o2Measured.value`
    : cap.id === "carbon-dioxide"
    ? `variables.co2Measured.value`
    : cap.id === "carbon-monoxide"
    ? `variables.coMeasured.value`
    : cap.id === "flue-gas-loss"
    ? `((variables.stackTemperature.value - variables.ambientTemperature.value) / variables.stackTemperature.value) * 8.5 + variables.excessAir.value * 0.05`
    : cap.id === "stack-loss"
    ? `((variables.stackTemperature.value - variables.ambientTemperature.value) * variables.flueGasFlow.value * 1.005) / variables.fuelInput.value * 100`
    : `(variables.flameStability.value * 0.35 + variables.ignitionReliability.value * 0.25 + (100 - variables.airFuelRatio.value * 2) * 0.25 + variables.turndownRatio.value * 5 * 0.15)`;

  const devExpr = isHigher
    ? `round(metric - normal, 1)`
    : `round(metric - normal, 1)`;

  const perfExpr = isHigher
    ? `round(normal > 0 ? (metric / normal) * 100 : 0, 1)`
    : `round(metric > 0 ? (normal / metric) * 100 : 0, 1)`;

  return `import { ${pascalToScreaming(cap.pascal)}_THRESHOLDS, type ${statusType(cap)} } from "./thresholds";
import type { ${cap.pascal}Variables } from "./variables";

export type ${cap.pascal}CalculationResult = {
  ${cap.metricKey}: number; deviationFromTarget: number; performanceIndex: number;
  performanceScore: number; calculationSummary: string;
  status: ${statusType(cap)}; statusLabel: string;
};

function evaluateStatus(metric: number): ${statusType(cap)} {
  const { excellent, normal, warning, critical } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;${evalFn}
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculate${cap.pascal}(variables: ${cap.pascal}Variables): ${cap.pascal}CalculationResult {
  const metric = round(${metricExpr}, ${cap.unit === "ppm" || cap.unit === "index" ? 0 : 1});
  const { normal, statusLabels } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;
  const deviationFromTarget = ${devExpr};
  const performanceIndex = ${perfExpr};
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex)));
  return {
    ${cap.metricKey}: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "${cap.formula} = " + metric + " ${cap.unit}.",
    status, statusLabel: statusLabels[status],
  };
}
`;
}

function genValidation(cap) {
  return `import { calculate${cap.pascal} } from "./formula";
import type { ${cap.pascal}CalculationResult } from "./formula";
import type { ${statusType(cap)} } from "./thresholds";
import { ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT, type ${cap.pascal}Variables } from "./variables";

export type ValidationResult = "PASS" | "WARNING" | "FAIL";
export type ${cap.pascal}ValidationCase = {
  id: string; name: string; input: ${cap.pascal}Variables;
  expectedOutput: { value: number; status: ${statusType(cap)} };
  tolerance: number; actualOutput: ${cap.pascal}CalculationResult; validationResult: ValidationResult;
};

function runCase(id, name, input, expected, expectedStatus, tolerance) {
  const actualOutput = calculate${cap.pascal}(input);
  const key = "${cap.metricKey}";
  const delta = Math.abs(actualOutput[key] - expected);
  const statusMatch = actualOutput.status === expectedStatus;
  return { id, name, input, expectedOutput: { value: expected, status: expectedStatus }, tolerance, actualOutput,
    validationResult: delta <= tolerance && statusMatch ? "PASS" : "FAIL" };
}

export function validate${cap.pascal}Formula(): ${cap.pascal}ValidationCase[] {
  return [runCase("val-simulation", "Simulation Dataset", ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT, ${cap.actual}, "warning", ${cap.unit === "ppm" ? 5 : 1})];
}

export function getValidationSummary() {
  const cases = validate${cap.pascal}Formula();
  const passed = cases.filter(c => c.validationResult === "PASS").length;
  return { total: cases.length, passed, warned: 0, failed: cases.length - passed, allPassed: passed === cases.length };
}
`;
}

function genEvidence(cap) {
  return `import type { ${cap.pascal}CalculationResult } from "./formula";
import { ${pascalToScreaming(cap.pascal)}_METADATA } from "./metadata";
import { ${pascalToScreaming(cap.pascal)}_THRESHOLDS } from "./thresholds";
import type { ${cap.pascal}Variables } from "./variables";

export type ${cap.pascal}Evidence = {
  observation: string; engineeringInterpretation: string; calculationSummary: string;
  trendMeaning: string; businessImpact: string; engineeringReference: string;
  confidence: number; targetComparison: string;
};

export function build${cap.pascal}Evidence(variables: ${cap.pascal}Variables, calculation: ${cap.pascal}CalculationResult): ${cap.pascal}Evidence {
  const { normal } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;
  const key = "${cap.metricKey}";
  return {
    observation: \`\${${pascalToScreaming(cap.pascal)}_METADATA.title}: \${calculation[key]} \${${pascalToScreaming(cap.pascal)}_METADATA.unit}. Status: \${calculation.statusLabel}.\`,
    engineeringInterpretation: "${cap.interpretation}",
    calculationSummary: calculation.calculationSummary,
    trendMeaning: "Combustion parameter trending toward warning band over current shift.",
    businessImpact: "Fuel and energy loss associated with combustion deviation — placeholder for cost model.",
    engineeringReference: \`\${${pascalToScreaming(cap.pascal)}_METADATA.engineeringReference} — \${${pascalToScreaming(cap.pascal)}_METADATA.title}\`,
    confidence: 78,
    targetComparison: \`Target: \${normal} | Actual: \${calculation[key]} | Deviation: \${calculation.deviationFromTarget}\`,
  };
}
`;
}

function genRecommendation(cap) {
  return `import type { ${cap.pascal}CalculationResult } from "./formula";
import type { ${cap.pascal}Evidence } from "./evidence";
import { ${pascalToScreaming(cap.pascal)}_THRESHOLDS, type ${statusType(cap)} } from "./thresholds";

export type RecommendationSeverity = "low" | "medium" | "high";
export type ${cap.pascal}Recommendation = {
  severity: RecommendationSeverity; possibleRootCauses: string[]; recommendedInspection: string[];
  recommendedAction: string; estimatedGasSavingPlaceholder: string; estimatedCostSavingPlaceholder: string;
  inspectionPriority: string; estimatedTime: string;
};

function mapSeverity(status: ${statusType(cap)}): RecommendationSeverity {
  if (status === "critical") return "high";
  if (status === "warning") return "medium";
  return "low";
}

export function build${cap.pascal}Recommendation(calculation: ${cap.pascal}CalculationResult, _evidence: ${cap.pascal}Evidence): ${cap.pascal}Recommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity,
    possibleRootCauses: ["Excess combustion air", "Burner tuning deviation", "Flame impingement", "Sensor drift"],
    recommendedInspection: ["Verify burner air-fuel ratio", "Check combustion analyzer calibration", "Inspect flame pattern"],
    recommendedAction: \`Adjust combustion parameters to move \${${pascalToScreaming(cap.pascal)}_METADATA.title} toward \${${pascalToScreaming(cap.pascal)}_THRESHOLDS.normal} \${${pascalToScreaming(cap.pascal)}_METADATA.unit} target.\`,
    estimatedGasSavingPlaceholder: "Estimated gas saving — placeholder.",
    estimatedCostSavingPlaceholder: "Estimated cost saving — placeholder.",
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
`;
}

function genMapDrawer(cap) {
  return `import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";
import type { ${cap.pascal}CapabilityResult } from "./index";

export function map${cap.pascal}ToDrawerEvidence(result: ${cap.pascal}CapabilityResult, equipmentName: string, createdAt: string): IEngineeringCapabilityEvidence {
  const { metadata, evidence, recommendation } = result;
  return {
    source: "engineering-capability", id: \`cap-\${metadata.id}\`, capabilityId: metadata.id,
    title: metadata.title, equipmentName, module: metadata.category, createdAt,
    observation: evidence.observation, calculationSummary: evidence.calculationSummary,
    targetComparison: evidence.targetComparison, engineeringMeaning: evidence.engineeringInterpretation,
    engineeringMeaningLabel: "Engineering Interpretation", possibleCauses: recommendation.possibleRootCauses,
    possibleCausesLabel: "Possible Root Causes", recommendation: recommendation.recommendedAction,
    businessImpact: evidence.businessImpact, fuelCostImpact: recommendation.estimatedCostSavingPlaceholder,
    engineeringReference: evidence.engineeringReference, confidenceScore: evidence.confidence,
  };
}
`;
}

function genIndex(cap) {
  return `import { build${cap.pascal}Evidence } from "./evidence";
import type { ${cap.pascal}Evidence } from "./evidence";
import { calculate${cap.pascal} } from "./formula";
import type { ${cap.pascal}CalculationResult } from "./formula";
import { ${pascalToScreaming(cap.pascal)}_METADATA } from "./metadata";
import type { ${cap.pascal}Metadata } from "./metadata";
import { build${cap.pascal}Recommendation } from "./recommendation";
import type { ${cap.pascal}Recommendation } from "./recommendation";
import { getValidationSummary, validate${cap.pascal}Formula, type ${cap.pascal}ValidationCase } from "./validation";
import { ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT, type ${cap.pascal}Variables } from "./variables";

export type ${cap.pascal}CapabilityResult = {
  metadata: ${cap.pascal}Metadata; variables: ${cap.pascal}Variables;
  calculation: ${cap.pascal}CalculationResult; evidence: ${cap.pascal}Evidence;
  recommendation: ${cap.pascal}Recommendation;
  validation: { cases: ${cap.pascal}ValidationCase[]; summary: ReturnType<typeof getValidationSummary> };
};

export function run${cap.pascal}Capability(variables: ${cap.pascal}Variables = ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT): ${cap.pascal}CapabilityResult {
  const calculation = calculate${cap.pascal}(variables);
  const evidence = build${cap.pascal}Evidence(variables, calculation);
  const recommendation = build${cap.pascal}Recommendation(calculation, evidence);
  return { metadata: ${pascalToScreaming(cap.pascal)}_METADATA, variables, calculation, evidence, recommendation,
    validation: { cases: validate${cap.pascal}Formula(), summary: getValidationSummary() } };
}

export { ${pascalToScreaming(cap.pascal)}_METADATA } from "./metadata";
export { ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT, type ${cap.pascal}Variables } from "./variables";
export { ${pascalToScreaming(cap.pascal)}_THRESHOLDS, toKpiHealthStatus } from "./thresholds";
export { calculate${cap.pascal}, type ${cap.pascal}CalculationResult } from "./formula";
export { build${cap.pascal}Evidence, type ${cap.pascal}Evidence } from "./evidence";
export { build${cap.pascal}Recommendation, type ${cap.pascal}Recommendation } from "./recommendation";
export { map${cap.pascal}ToDrawerEvidence } from "./map-to-drawer-evidence";
`;
}

function genReadme(cap) {
  return `# ${cap.title}

Engineering capability within Combustion Intelligence discipline.

## Pipeline
variables → formula → thresholds → evidence → recommendation → index → map-to-drawer-evidence
`;
}

for (const cap of caps) {
  const dir = path.join(root, cap.id);
  fs.mkdirSync(dir, { recursive: true });
  const files = {
    "metadata.ts": genMetadata(cap),
    "variables.ts": genVariables(cap),
    "thresholds.ts": genThresholds(cap),
    "formula.ts": genFormula(cap),
    "validation.ts": genValidation(cap),
    "evidence.ts": genEvidence(cap),
    "recommendation.ts": genRecommendation(cap),
    "map-to-drawer-evidence.ts": genMapDrawer(cap),
    "index.ts": genIndex(cap),
    "README.md": genReadme(cap),
  };
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
  }
}

// Re-export barrels for existing capabilities
for (const id of ["boiler-efficiency", "specific-gas"]) {
  const dir = path.join(root, id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.ts"), `export * from "@/features/engineering-capabilities/${id}";\n`);
}

console.log("Generated", caps.length, "capabilities + 2 re-exports");
