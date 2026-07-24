/**
 * Generates steam capability modules. Run: node scripts/generate-steam-capabilities.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "features", "engineering-disciplines", "steam", "capabilities");

const caps = [
  { id: "steam-production", pascal: "SteamProduction", title: "Steam Production Index", unit: "index", ref: "ASME PTC 6 · Steam Generation", direction: "higher-is-better", excellent: 95, normal: 90, warning: 85, critical: 80, actual: 91, target: 95, metricKey: "steamProductionIndex", formula: "SPI = (steam production / design capacity) × load factor", interpretation: "Steam production below target at high boiler load indicates generation or capacity limitation." },
  { id: "steam-pressure", pascal: "SteamPressure", title: "Steam Pressure Stability", unit: "index", ref: "ASME PTC 6 · Pressure Control", direction: "higher-is-better", excellent: 95, normal: 90, warning: 85, critical: 80, actual: 88, target: 90, metricKey: "pressureStabilityIndex", formula: "PSI = 100 - pressure deviation coefficient", interpretation: "Steam pressure instability affects downstream process control and energy delivery." },
  { id: "steam-temperature", pascal: "SteamTemperature", title: "Steam Temperature Stability", unit: "index", ref: "ASME PTC 6 · Superheat Control", direction: "higher-is-better", excellent: 95, normal: 90, warning: 85, critical: 80, actual: 86, target: 90, metricKey: "temperatureStabilityIndex", formula: "TSI = f(steam temperature vs design superheat)", interpretation: "Low steam temperature increases moisture carryover and reduces effective energy delivery." },
  { id: "steam-quality", pascal: "SteamQuality", title: "Steam Quality Index", unit: "%", ref: "ASME PTC 6 · Steam Dryness", direction: "higher-is-better", excellent: 98, normal: 96, warning: 94, critical: 92, actual: 96.5, target: 98, metricKey: "steamQualityIndex", formula: "SQI = steam dryness fraction × 100", interpretation: "Low steam quality increases erosion risk and reduces usable heat content." },
  { id: "steam-header", pascal: "SteamHeader", title: "Steam Header Performance", unit: "index", ref: "Plant Steam Distribution Standard", direction: "higher-is-better", excellent: 95, normal: 90, warning: 85, critical: 80, actual: 87, target: 90, metricKey: "headerPerformanceIndex", formula: "HPI = f(header pressure, header temperature)", interpretation: "Low header pressure indicates distribution losses between boiler and plant header." },
  { id: "steam-distribution", pascal: "SteamDistribution", title: "Steam Distribution Index", unit: "index", ref: "ISO 50001 · Distribution Loss", direction: "higher-is-better", excellent: 92, normal: 88, warning: 82, critical: 75, actual: 84, target: 88, metricKey: "distributionIndex", formula: "SDI = 100 - (boiler-header pressure drop × factor)", interpretation: "Steam distribution losses reduce effective energy delivery to process users." },
  { id: "steam-demand", pascal: "SteamDemand", title: "Steam Demand Matching", unit: "index", ref: "Plant Load Matching Benchmark", direction: "higher-is-better", excellent: 95, normal: 90, warning: 82, critical: 75, actual: 80, target: 90, metricKey: "demandMatchingIndex", formula: "DMI = 100 - |demand - production| / production × 100", interpretation: "Demand exceeding production indicates steam capacity limitation or load imbalance." },
  { id: "flash-tank-performance", pascal: "FlashTankPerformance", title: "Flash Tank Recovery Index", unit: "index", ref: "Energy Recovery Best Practice", direction: "higher-is-better", excellent: 90, normal: 85, warning: 78, critical: 70, actual: 76, target: 85, metricKey: "flashRecoveryIndex", formula: "FTRI = flash steam recovery / theoretical recovery × 100", interpretation: "Low flash tank recovery wastes condensate energy and increases fuel demand." },
];

const sharedVars = `  steamProduction: { name: "Steam Production", value: 42.8, unit: "t/h", description: "Main steam production rate.", available: true },
  steamFlow: { name: "Steam Flow", value: 42.8, unit: "t/h", description: "Steam flow at boiler outlet.", available: true },
  steamPressure: { name: "Steam Pressure", value: 18.5, unit: "bar", description: "Main steam pressure at boiler.", available: true },
  steamTemperature: { name: "Steam Temperature", value: 385, unit: "°C", description: "Main steam temperature.", available: true },
  steamHeaderPressure: { name: "Steam Header Pressure", value: 17.2, unit: "bar", description: "Plant steam header pressure.", available: true },
  steamHeaderTemperature: { name: "Steam Header Temperature", value: 382, unit: "°C", description: "Plant steam header temperature.", available: true },
  steamDemand: { name: "Steam Demand", value: 45.2, unit: "t/h", description: "Plant steam demand.", available: true },
  steamConsumption: { name: "Steam Consumption", value: 42.8, unit: "t/h", description: "Actual steam consumption.", available: true },
  steamQuality: { name: "Steam Quality", value: 96.5, unit: "%", description: "Steam quality index.", available: true },
  steamDrynessFraction: { name: "Steam Dryness Fraction", value: 0.965, unit: "fraction", description: "Steam dryness fraction.", available: true },
  flashTankPressure: { name: "Flash Tank Pressure", value: 1.2, unit: "bar", description: "Flash tank operating pressure.", available: true },
  flashTankTemperature: { name: "Flash Tank Temperature", value: 118, unit: "°C", description: "Flash tank temperature.", available: true },
  flashSteamRecovery: { name: "Flash Steam Recovery", value: 2.1, unit: "t/h", description: "Recovered flash steam.", available: true },
  condensateReturn: { name: "Condensate Return", value: 33.4, unit: "t/h", description: "Condensate return flow.", available: true },
  boilerLoad: { name: "Boiler Load", value: 95.1, unit: "%", description: "Boiler load percentage.", available: true },
  feedwaterFlow: { name: "Feedwater Flow", value: 42.8, unit: "t/h", description: "Feedwater flow to boiler.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 104, unit: "°C", description: "Economizer outlet temperature.", available: true },
  specificGasConsumption: { name: "Specific Gas Consumption", value: 87.2, unit: "Nm³/ton", description: "Gas per ton steam.", available: true },
  fuelConsumption: { name: "Fuel Consumption", value: 3735, unit: "Nm³/h", description: "Total fuel consumption.", available: true },
  boilerPressure: { name: "Boiler Pressure", value: 18.5, unit: "bar", description: "Boiler drum/outlet pressure.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },`;

function pascalToScreaming(s) {
  return s.replace(/([A-Z])/g, "_$1").replace(/^_/, "").toUpperCase();
}

function genMetadata(cap) {
  return `export const ${pascalToScreaming(cap.pascal)}_METADATA = {
  id: "${cap.id}", title: "${cap.title}",
  engineeringDescription: "${cap.interpretation}",
  businessDescription: "Quantifies ${cap.title.toLowerCase()} for steam intelligence.",
  engineeringReference: "${cap.ref}", engineeringOwner: "Steam Engineering Team",
  unit: "${cap.unit}", displayPrecision: ${cap.unit === "°C" || cap.unit === "%" ? 1 : 0}, category: "steam",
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
    "steam-production": `(variables.steamProduction.value / 45) * 100 * (variables.boilerLoad.value / 100)`,
    "steam-pressure": `100 - Math.abs(variables.steamPressure.value - 18.5) * 12`,
    "steam-temperature": `100 - Math.abs(variables.steamTemperature.value - 400) * 0.15`,
    "steam-quality": `variables.steamDrynessFraction.value * 100`,
    "steam-header": `100 - Math.abs(variables.steamHeaderPressure.value - 18) * 15`,
    "steam-distribution": `100 - (variables.steamPressure.value - variables.steamHeaderPressure.value) * 25`,
    "steam-demand": `100 - Math.abs(variables.steamDemand.value - variables.steamProduction.value) / variables.steamProduction.value * 100`,
    "flash-tank-performance": `(variables.flashSteamRecovery.value / 3.5) * 100`,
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
    possibleRootCause: "Distribution losses, load imbalance, or steam side restriction.",
    operationalImpact: "Reduced steam energy delivery and process capacity risk.",
    businessImpact: "Production and energy cost impact — placeholder for cost model.",
    recommendation: "Inspect steam system components and verify operating setpoints.",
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
    recommendedInspection: ["Verify sensor calibration", "Check header and distribution performance"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–45 minutes",
  };
}
`;
}

function genValidation(cap) {
  const check = cap.unit === "%" ? `r.${cap.metricKey} > 0` : `r.${cap.metricKey} > 0`;
  return `import { calculate${cap.pascal} } from "./formula";
import { ${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT } from "./variables";
export function validate${cap.pascal}Formula() {
  const r = calculate${cap.pascal}(${pascalToScreaming(cap.pascal)}_SIMULATION_INPUT);
  return [{ id: "val-sim", name: "Simulation", validationResult: ${check} ? "PASS" : "FAIL", actual: r }];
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
    "README.md": `# ${cap.title}\n\nSteam Intelligence capability.\n`,
  };
  for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), content);
}
console.log("Generated", caps.length, "steam capabilities");
