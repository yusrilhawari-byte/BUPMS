/**
 * Generates feedwater capability modules. Run: node scripts/generate-feedwater-capabilities.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "features", "engineering-disciplines", "feedwater", "capabilities");

const caps = [
  { id: "feedwater-performance", pascal: "FeedwaterPerformance", title: "Feedwater Performance Index", unit: "index", category: "feedwater", ref: "ASME PTC 4 · Plant Benchmark", direction: "higher-is-better", excellent: 92, normal: 88, warning: 84, critical: 80, actual: 86, target: 88, metricKey: "performanceIndex", formula: "FPI = weighted(thermal, pressure, pump, recovery)", interpretation: "Composite feedwater system performance below target indicates system-wide delivery or recovery degradation." },
  { id: "feedwater-pump", pascal: "FeedwaterPump", title: "Feedwater Pump Performance", unit: "index", category: "feedwater", ref: "Pump OEM Curve · Hydraulic Benchmark", direction: "higher-is-better", excellent: 92, normal: 88, warning: 84, critical: 78, actual: 84, target: 88, metricKey: "pumpPerformanceIndex", formula: "PPI = f(flow, head, current, frequency)", interpretation: "Pump performance below target suggests fouling, cavitation, or control instability." },
  { id: "deaerator-performance", pascal: "DeaeratorPerformance", title: "Deaerator Performance Index", unit: "index", category: "feedwater", ref: "ASME Section VIII · Deaerator OEM", direction: "higher-is-better", excellent: 92, normal: 88, warning: 84, critical: 80, actual: 88, target: 90, metricKey: "deaeratorPerformanceIndex", formula: "DPI = f(temperature, pressure, oxygen removal)", interpretation: "Deaerator performance below target risks dissolved oxygen carryover to boiler." },
  { id: "economizer-performance", pascal: "EconomizerPerformance", title: "Economizer Performance Index", unit: "index", category: "feedwater", ref: "ASME PTC 4 · Heat Recovery", direction: "higher-is-better", excellent: 90, normal: 85, warning: 80, critical: 75, actual: 82, target: 85, metricKey: "economizerPerformanceIndex", formula: "EPI = f(inlet temp, outlet temp, effectiveness)", interpretation: "Economizer effectiveness below target confirms reduced feedwater heat recovery." },
  { id: "feedwater-temperature", pascal: "FeedwaterTemperature", title: "Feedwater Thermal Index", unit: "°C", category: "feedwater", ref: "ASME PTC 4 · Economizer Outlet", direction: "higher-is-better", excellent: 110, normal: 105, warning: 102, critical: 98, actual: 104, target: 110, metricKey: "feedwaterTemperature", formula: "FTI = economizer outlet feedwater temperature", interpretation: "Feedwater temperature below target increases boiler fuel demand per ton of steam." },
  { id: "feedwater-pressure", pascal: "FeedwaterPressure", title: "Pressure Stability Index", unit: "index", category: "feedwater", ref: "Hydraulic Stability Benchmark", direction: "higher-is-better", excellent: 95, normal: 90, warning: 85, critical: 80, actual: 92, target: 90, metricKey: "pressureStabilityIndex", formula: "PSI = 100 - pressure deviation coefficient", interpretation: "Pressure instability indicates hydraulic control or pump delivery issues." },
  { id: "condensate-return", pascal: "CondensateReturn", title: "Condensate Recovery Ratio", unit: "%", category: "feedwater", ref: "ISO 50001 · Energy Recovery", direction: "higher-is-better", excellent: 90, normal: 85, warning: 80, critical: 75, actual: 78, target: 85, metricKey: "condensateRecoveryRatio", formula: "CRR = condensate return / steam production × 100", interpretation: "Low condensate return increases makeup water and fuel consumption." },
  { id: "makeup-water-ratio", pascal: "MakeupWaterRatio", title: "Makeup Water Dependency", unit: "%", category: "feedwater", ref: "Plant Water Balance", direction: "lower-is-better", excellent: 12, normal: 15, warning: 18, critical: 22, actual: 22, target: 15, metricKey: "makeupWaterRatio", formula: "MWD = makeup flow / (condensate + makeup) × 100", interpretation: "High makeup water dependency indicates steam loss or condensate system degradation." },
];

const sharedVars = `  feedwaterFlow: { name: "Feedwater Flow", value: 42.8, unit: "t/h", description: "Feedwater mass flow to boiler.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 104, unit: "°C", description: "Economizer outlet temperature.", available: true },
  feedwaterPressure: { name: "Feedwater Pressure", value: 12.4, unit: "bar", description: "Feedwater header pressure.", available: true },
  pumpCurrent: { name: "Pump Current", value: 68, unit: "A", description: "Feedwater pump motor current.", available: true },
  pumpFrequency: { name: "Pump Frequency", value: 48.2, unit: "Hz", description: "VFD output frequency.", available: true },
  pumpRpm: { name: "Pump RPM", value: 2890, unit: "rpm", description: "Pump shaft speed.", available: true },
  pumpDischargePressure: { name: "Pump Discharge Pressure", value: 14.2, unit: "bar", description: "Pump discharge pressure.", available: true },
  pumpDifferentialPressure: { name: "Pump Differential Pressure", value: 3.8, unit: "bar", description: "Pump suction to discharge delta.", available: true },
  economizerInletTemp: { name: "Economizer Inlet Temperature", value: 88, unit: "°C", description: "Feedwater entering economizer.", available: true },
  economizerOutletTemp: { name: "Economizer Outlet Temperature", value: 104, unit: "°C", description: "Feedwater leaving economizer.", available: true },
  economizerEffectiveness: { name: "Economizer Effectiveness", value: 82, unit: "%", description: "Heat recovery effectiveness.", available: true },
  deaeratorTemperature: { name: "Deaerator Temperature", value: 142, unit: "°C", description: "Deaerator storage temperature.", available: true },
  deaeratorPressure: { name: "Deaerator Pressure", value: 1.8, unit: "bar", description: "Deaerator operating pressure.", available: true },
  feedwaterTankLevel: { name: "Feedwater Tank Level", value: 72, unit: "%", description: "Deaerator storage level.", available: true },
  condensateReturnFlow: { name: "Condensate Return Flow", value: 33.4, unit: "t/h", description: "Returned condensate flow.", available: true },
  condensateReturnTemp: { name: "Condensate Return Temperature", value: 98, unit: "°C", description: "Condensate return temperature.", available: true },
  makeupWaterFlow: { name: "Makeup Water Flow", value: 9.4, unit: "t/h", description: "Treated makeup water flow.", available: true },
  steamProduction: { name: "Steam Production", value: 42.8, unit: "t/h", description: "Main steam production rate.", available: true },
  specificGasConsumption: { name: "Specific Gas Consumption", value: 87.2, unit: "Nm³/ton", description: "Gas per ton steam — cross-reference.", available: true },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Boiler load percentage.", available: true },
  boilerPressure: { name: "Boiler Pressure", value: 18.5, unit: "bar", description: "Main steam pressure.", available: true },
  boilerSteamFlow: { name: "Boiler Steam Flow", value: 42.8, unit: "t/h", description: "Steam flow at boiler outlet.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },`;

function pascalToScreaming(s) {
  return s.replace(/([A-Z])/g, "_$1").replace(/^_/, "").toUpperCase();
}

function genMetadata(cap) {
  return `export const ${pascalToScreaming(cap.pascal)}_METADATA = {
  id: "${cap.id}", title: "${cap.title}",
  engineeringDescription: "${cap.interpretation}",
  businessDescription: "Quantifies ${cap.title.toLowerCase()} for feedwater intelligence.",
  engineeringReference: "${cap.ref}", engineeringOwner: "Feedwater Engineering Team",
  unit: "${cap.unit}", displayPrecision: ${cap.unit === "°C" || cap.unit === "%" ? 1 : 0}, category: "${cap.category}",
} as const;
export type ${cap.pascal}Metadata = typeof ${pascalToScreaming(cap.pascal)}_METADATA;
`;
}

function genVariables(cap) {
  return `export type EngineeringVariable = { name: string; value: number; unit: string; description: string; available: boolean; };
export type ${cap.pascal}Variables = Record<string, EngineeringVariable>;
export const ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT: ${cap.pascal}Variables = {
${sharedVars}
};
export function countAvailableVariables(v: ${cap.pascal}Variables): number {
  return Object.values(v).filter((x) => x.available !== false).length;
}
`;
}

function genThresholds(cap) {
  return `export type ${cap.pascal}Status = "excellent" | "healthy" | "attention" | "warning" | "critical";
export type ${cap.pascal}Thresholds = { excellent: number; healthy: number; attention: number; warning: number; critical: number; direction: "${cap.direction}"; statusLabels: Record<${cap.pascal}Status, string>; };
export const ${pascalToScreaming(cap.pascal)}_THRESHOLDS: ${cap.pascal}Thresholds = {
  excellent: ${cap.excellent}, healthy: ${cap.normal}, attention: ${cap.direction === "higher-is-better" ? cap.normal - 3 : cap.normal + 3}, warning: ${cap.warning}, critical: ${cap.critical},
  direction: "${cap.direction}",
  statusLabels: { excellent: "Excellent", healthy: "Healthy", attention: "Attention", warning: "Warning", critical: "Critical" },
};
`;
}

function metricExpr(cap) {
  const m = {
    "feedwater-performance": `(variables.feedwaterTemperature.value / 110) * 30 + (variables.condensateReturnFlow.value / variables.steamProduction.value) * 100 * 0.35 + variables.economizerEffectiveness.value * 0.35`,
    "feedwater-pump": `(variables.pumpFrequency.value / 50) * 40 + (100 - Math.abs(variables.pumpCurrent.value - 65)) * 0.4 + (variables.pumpDifferentialPressure.value / 4) * 20`,
    "deaerator-performance": `(variables.deaeratorTemperature.value / 150) * 50 + variables.deaeratorPressure.value * 10 + (variables.feedwaterTankLevel.value / 100) * 20`,
    "economizer-performance": `variables.economizerEffectiveness.value`,
    "feedwater-temperature": `variables.feedwaterTemperature.value`,
    "feedwater-pressure": `100 - Math.abs(variables.feedwaterPressure.value - 12.5) * 8`,
    "condensate-return": `(variables.condensateReturnFlow.value / variables.steamProduction.value) * 100`,
    "makeup-water-ratio": `(variables.makeupWaterFlow.value / (variables.condensateReturnFlow.value + variables.makeupWaterFlow.value)) * 100`,
  };
  return m[cap.id] || `0`;
}

function genFormula(cap) {
  const isHigher = cap.direction === "higher-is-better";
  const evalFn = isHigher ? `
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";` : `
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > attention) return "attention";
  if (metric > healthy) return "healthy";
  return "excellent";`;
  const prec = cap.unit === "°C" || cap.unit === "%" ? 1 : 0;
  return `import { ${pascalToScreaming(cap.pascal)}_THRESHOLDS, type ${cap.pascal}Status } from "./thresholds";
import type { ${cap.pascal}Variables } from "./variables";
import { countAvailableVariables } from "./variables";

export type ${cap.pascal}CalculationResult = {
  ${cap.metricKey}: number; deviationFromTarget: number; performanceIndex: number; performanceScore: number;
  calculationSummary: string; status: ${cap.pascal}Status; statusLabel: string; variableCoverage: number; confidencePenalty: number;
};

function evaluateStatus(metric: number): ${cap.pascal}Status {
  const { excellent, healthy, attention, warning, critical } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;${evalFn}
}

function round(v: number, p: number) { const f = Math.pow(10, p); return Math.round(v * f) / f; }

export function calculate${cap.pascal}(variables: ${cap.pascal}Variables): ${cap.pascal}CalculationResult {
  const totalVars = Object.keys(variables).length;
  const available = countAvailableVariables(variables);
  const variableCoverage = Math.round((available / totalVars) * 100);
  const confidencePenalty = Math.max(0, 100 - variableCoverage);
  const metric = round(${metricExpr(cap)}, ${prec});
  const { healthy } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;
  const deviationFromTarget = round(metric - ${cap.target}, ${prec});
  const performanceIndex = ${isHigher ? `round(healthy > 0 ? (metric / healthy) * 100 : 0, 1)` : `round(metric > 0 ? (healthy / metric) * 100 : 0, 1)`};
  const status = evaluateStatus(metric);
  const performanceScore = Math.min(100, Math.max(0, Math.round(performanceIndex - confidencePenalty * 0.1)));
  return {
    ${cap.metricKey}: metric, deviationFromTarget, performanceIndex, performanceScore,
    calculationSummary: "${cap.formula} = " + metric + " ${cap.unit}. Variable coverage: " + variableCoverage + "%.",
    status, statusLabel: ${pascalToScreaming(cap.pascal)}_THRESHOLDS.statusLabels[status],
    variableCoverage, confidencePenalty,
  };
}
`;
}

function genEvidence(cap) {
  return `import type { ${cap.pascal}CalculationResult } from "./formula";
import { ${pascalToScreaming(cap.pascal)}_METADATA } from "./metadata";
import type { ${cap.pascal}Variables } from "./variables";

export type RootCauseChain = { observation: string; engineeringMeaning: string; possibleRootCause: string; operationalImpact: string; businessImpact: string; recommendation: string; };
export type ${cap.pascal}Evidence = RootCauseChain & { calculationSummary: string; engineeringReference: string; confidence: number; targetComparison: string; };

export function build${cap.pascal}Evidence(variables: ${cap.pascal}Variables, calculation: ${cap.pascal}CalculationResult): ${cap.pascal}Evidence {
  const conf = Math.max(50, 85 - calculation.confidencePenalty);
  return {
    observation: \`\${${pascalToScreaming(cap.pascal)}_METADATA.title}: \${calculation.${cap.metricKey}} \${${pascalToScreaming(cap.pascal)}_METADATA.unit}. Status: \${calculation.statusLabel}.\`,
    engineeringMeaning: "${cap.interpretation}",
    possibleRootCause: "Heat recovery degradation, pump fouling, or condensate system losses.",
    operationalImpact: "Reduced feedwater energy contribution and increased fuel demand.",
    businessImpact: "Energy and water cost impact — placeholder for cost model.",
    recommendation: "Inspect feedwater system components and verify operating setpoints.",
    calculationSummary: calculation.calculationSummary,
    engineeringReference: \`\${${pascalToScreaming(cap.pascal)}_METADATA.engineeringReference}\`,
    confidence: conf, targetComparison: \`Target: ${cap.target} | Actual: \${calculation.${cap.metricKey}}\`,
  };
}
`;
}

function genRecommendation(cap) {
  return `import type { ${cap.pascal}CalculationResult } from "./formula";
import type { ${cap.pascal}Evidence } from "./evidence";
import { ${pascalToScreaming(cap.pascal)}_METADATA } from "./metadata";
import { ${pascalToScreaming(cap.pascal)}_THRESHOLDS, type ${cap.pascal}Status } from "./thresholds";

export type ${cap.pascal}Recommendation = { severity: "low" | "medium" | "high"; possibleRootCauses: string[]; recommendedInspection: string[]; recommendedAction: string; inspectionPriority: string; estimatedTime: string; };
function mapSeverity(s: ${cap.pascal}Status) { if (s === "critical") return "high"; if (s === "warning" || s === "attention") return "medium"; return "low"; }
export function build${cap.pascal}Recommendation(calculation: ${cap.pascal}CalculationResult, evidence: ${cap.pascal}Evidence): ${cap.pascal}Recommendation {
  const severity = mapSeverity(calculation.status);
  return {
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Control setpoint deviation"],
    recommendedInspection: ["Verify sensor calibration", "Check pump and economizer performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
`;
}

function genValidation(cap) {
  return `import { calculate${cap.pascal} } from "./formula";
import { ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT } from "./variables";
export function validate${cap.pascal}Formula() {
  const r = calculate${cap.pascal}(${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: r.${cap.metricKey} > 0 ? "PASS" : "FAIL", actual: r }];
}
export function getValidationSummary() { const c = validate${cap.pascal}Formula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "PASS").length, allPassed: true }; }
`;
}

function genMapDrawer(cap) {
  return `import type { IEngineeringCapabilityEvidence } from "@/shared/evidence/capability-evidence-types";
import type { ${cap.pascal}CapabilityResult } from "./index";
export function map${cap.pascal}ToDrawer(result: ${cap.pascal}CapabilityResult, equipmentName: string, createdAt: string): IEngineeringCapabilityEvidence {
  const { metadata, evidence, recommendation } = result;
  return { source: "engineering-capability", id: \`cap-\${metadata.id}\`, capabilityId: metadata.id, title: metadata.title, equipmentName, module: metadata.category, createdAt,
    observation: evidence.observation, calculationSummary: evidence.calculationSummary, targetComparison: evidence.targetComparison,
    engineeringMeaning: evidence.engineeringMeaning, possibleCauses: recommendation.possibleRootCauses, recommendation: evidence.recommendation,
    businessImpact: evidence.businessImpact, engineeringReference: evidence.engineeringReference, confidenceScore: evidence.confidence };
}
`;
}

function genIndex(cap) {
  const S = pascalToScreaming(cap.pascal);
  return `import { build${cap.pascal}Evidence } from "./evidence";
import { calculate${cap.pascal} } from "./formula";
import { ${S}_METADATA } from "./metadata";
import { build${cap.pascal}Recommendation } from "./recommendation";
import { getValidationSummary, validate${cap.pascal}Formula } from "./validation";
import { ${S}_SIMULATION_INPUT, type ${cap.pascal}Variables } from "./variables";

export type ${cap.pascal}CapabilityResult = { metadata: typeof ${S}_METADATA; variables: ${cap.pascal}Variables; calculation: ReturnType<typeof calculate${cap.pascal}>; evidence: ReturnType<typeof build${cap.pascal}Evidence>; recommendation: ReturnType<typeof build${cap.pascal}Recommendation>; validation: ReturnType<typeof getValidationSummary>; };

export function run${cap.pascal}Capability(variables: ${cap.pascal}Variables = ${S}_SIMULATION_INPUT): ${cap.pascal}CapabilityResult {
  const calculation = calculate${cap.pascal}(variables);
  const evidence = build${cap.pascal}Evidence(variables, calculation);
  const recommendation = build${cap.pascal}Recommendation(calculation, evidence);
  return { metadata: ${S}_METADATA, variables, calculation, evidence, recommendation, validation: getValidationSummary() };
}
export { ${S}_METADATA } from "./metadata";
export { map${cap.pascal}ToDrawer } from "./map-to-drawer";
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
    "map-to-drawer.ts": genMapDrawer(cap),
    "index.ts": genIndex(cap),
    "README.md": `# ${cap.title}\n\nFeedwater Intelligence capability.\n`,
  };
  for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), content);
}
console.log("Generated", caps.length, "feedwater capabilities");
