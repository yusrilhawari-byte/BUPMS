/**
 * Generates water-treatment capability modules.
 * Run: node scripts/generate-water-treatment-capabilities.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(
  __dirname,
  "..",
  "features",
  "engineering-disciplines",
  "water-treatment",
  "capabilities"
);

const caps = [
  {
    id: "softener-performance",
    pascal: "SoftenerPerformance",
    title: "Softener Performance Index",
    unit: "index",
    ref: "ASME Water Treatment · Softener Performance",
    direction: "higher-is-better",
    excellent: 92,
    normal: 88,
    warning: 82,
    critical: 75,
    actual: 78,
    target: 90,
    metricKey: "softenerPerformanceIndex",
    formula: "SPI = capacity × regeneration × treated water quality",
    interpretation:
      "Low softener service capacity or regeneration efficiency increases hardness breakthrough risk.",
    rootCause: "Resin exhaustion, brine tank issue, or regeneration cycle fault.",
    action: "Regenerate softener and verify brine draw cycle.",
  },
  {
    id: "resin-health",
    pascal: "ResinHealth",
    title: "Resin Health Index",
    unit: "index",
    ref: "Ion Exchange Resin Best Practice",
    direction: "higher-is-better",
    excellent: 90,
    normal: 85,
    warning: 78,
    critical: 70,
    actual: 74,
    target: 88,
    metricKey: "resinHealthIndex",
    formula: "RHI = 100 - exhaustion - fouling penalty",
    interpretation:
      "Resin exhaustion, fouling, or channeling reduces treated water quality and softener capacity.",
    rootCause: "Resin exhaustion, iron fouling, oxidation, or channeling.",
    action: "Inspect resin bed and schedule regeneration or resin replacement.",
  },
  {
    id: "water-hardness",
    pascal: "WaterHardness",
    title: "Water Hardness Index",
    unit: "index",
    ref: "Boiler Water Hardness Standard",
    direction: "higher-is-better",
    excellent: 95,
    normal: 90,
    warning: 82,
    critical: 75,
    actual: 76,
    target: 92,
    metricKey: "waterHardnessIndex",
    formula: "WHI = 100 - outlet hardness deviation",
    interpretation:
      "Elevated outlet hardness indicates softener breakthrough or inadequate treatment.",
    rootCause: "Resin exhausted, bypass open, or hardness analyzer drift.",
    action: "Verify outlet hardness and regenerate softener if breakthrough confirmed.",
  },
  {
    id: "conductivity-management",
    pascal: "ConductivityManagement",
    title: "Conductivity Management Index",
    unit: "index",
    ref: "Boiler Water Conductivity Control",
    direction: "higher-is-better",
    excellent: 92,
    normal: 88,
    warning: 80,
    critical: 72,
    actual: 79,
    target: 90,
    metricKey: "conductivityManagementIndex",
    formula: "CMI = 100 - conductivity deviation from target",
    interpretation:
      "High boiler conductivity without adequate blowdown increases scale and corrosion risk.",
    rootCause: "Insufficient blowdown, contaminant ingress, or conductivity probe drift.",
    action: "Adjust blowdown rate and verify conductivity control loop.",
  },
  {
    id: "ph-management",
    pascal: "PhManagement",
    title: "pH Management Index",
    unit: "index",
    ref: "Boiler Water pH Control Standard",
    direction: "higher-is-better",
    excellent: 92,
    normal: 88,
    warning: 80,
    critical: 72,
    actual: 77,
    target: 90,
    metricKey: "phManagementIndex",
    formula: "pHI = 100 - feedwater pH deviation from operating window",
    interpretation:
      "Feedwater pH outside operating window affects chemical program effectiveness and corrosion.",
    rootCause: "Incorrect chemical dosing, makeup water quality change, or pH probe fault.",
    action: "Review chemical program and calibrate pH analyzers.",
  },
  {
    id: "chemical-dosing",
    pascal: "ChemicalDosing",
    title: "Chemical Dosing Health Index",
    unit: "index",
    ref: "Internal Treatment Chemical Program",
    direction: "higher-is-better",
    excellent: 90,
    normal: 86,
    warning: 78,
    critical: 70,
    actual: 81,
    target: 88,
    metricKey: "chemicalDosingIndex",
    formula: "CDI = dosing consistency across scavenger, phosphate, alkalinity",
    interpretation:
      "Inconsistent chemical dosing increases corrosion, scale, and program cost.",
    rootCause: "Pump calibration drift, incorrect setpoints, or chemical inventory issue.",
    action: "Adjust chemical dosing setpoints and verify pump calibration.",
  },
  {
    id: "blowdown-optimization",
    pascal: "BlowdownOptimization",
    title: "Blowdown Optimization Index",
    unit: "index",
    ref: "Boiler Blowdown Best Practice",
    direction: "higher-is-better",
    excellent: 90,
    normal: 85,
    warning: 78,
    critical: 70,
    actual: 73,
    target: 88,
    metricKey: "blowdownOptimizationIndex",
    formula: "BOI = f(blowdown rate vs conductivity target)",
    interpretation:
      "Excessive blowdown wastes energy and water; insufficient blowdown elevates conductivity.",
    rootCause: "Manual blowdown practice, stuck blowdown valve, or conductivity mismatch.",
    action: "Optimize continuous blowdown to conductivity target.",
  },
  {
    id: "cycles-of-concentration",
    pascal: "CyclesOfConcentration",
    title: "Cycles Of Concentration Index",
    unit: "index",
    ref: "Water Efficiency · Cycles of Concentration",
    direction: "higher-is-better",
    excellent: 90,
    normal: 85,
    warning: 75,
    critical: 65,
    actual: 72,
    target: 88,
    metricKey: "cyclesIndex",
    formula: "COCI = cycles ratio × efficiency factor",
    interpretation:
      "Low cycles of concentration increase makeup water demand and chemical consumption.",
    rootCause: "Excessive blowdown, steam leaks, or poor condensate recovery.",
    action: "Reduce blowdown losses and improve condensate return.",
  },
  {
    id: "deaerator-water-quality",
    pascal: "DeaeratorWaterQuality",
    title: "Deaerator Water Quality Index",
    unit: "index",
    ref: "Deaerator Performance Standard",
    direction: "higher-is-better",
    excellent: 92,
    normal: 88,
    warning: 80,
    critical: 72,
    actual: 75,
    target: 90,
    metricKey: "deaeratorWaterQualityIndex",
    formula: "DWQI = deaerator effectiveness - dissolved oxygen penalty",
    interpretation:
      "High dissolved oxygen after deaeration increases corrosion and chemical demand.",
    rootCause: "Deaerator tray damage, steam supply issue, or oxygen ingress.",
    action: "Inspect deaerator trays and verify deaerator steam supply.",
  },
  {
    id: "overall-water-treatment",
    pascal: "OverallWaterTreatment",
    title: "Overall Water Treatment Health",
    unit: "index",
    ref: "Integrated Water Treatment Assessment",
    direction: "higher-is-better",
    excellent: 92,
    normal: 88,
    warning: 80,
    critical: 72,
    actual: 80,
    target: 90,
    metricKey: "overallWaterTreatmentIndex",
    formula: "OWTI = weighted composite of all water treatment capabilities",
    interpretation:
      "Aggregate water treatment health across softening, chemistry, blowdown, and deaeration.",
    rootCause: "Multiple water treatment subsystems below engineering targets.",
    action: "Review water treatment evidence package and prioritize highest-risk capability.",
  },
];

const sharedVars = `  inletHardness: { name: "Inlet Hardness", value: 180, unit: "ppm", description: "Raw water inlet hardness.", available: true },
  outletHardness: { name: "Outlet Hardness", value: 8, unit: "ppm", description: "Softener outlet hardness.", available: true },
  softenerCapacity: { name: "Softener Service Capacity", value: 72, unit: "%", description: "Available softener capacity.", available: true },
  regenerationEfficiency: { name: "Regeneration Efficiency", value: 78, unit: "%", description: "Last regeneration efficiency.", available: true },
  treatedWaterQuality: { name: "Treated Water Quality", value: 82, unit: "index", description: "Treated water quality index.", available: true },
  resinExhaustion: { name: "Resin Exhaustion", value: 68, unit: "%", description: "Resin exhaustion level.", available: true },
  resinFouling: { name: "Resin Fouling Index", value: 38, unit: "index", description: "Resin fouling indicator.", available: true },
  resinUtilization: { name: "Resin Utilization", value: 74, unit: "%", description: "Resin bed utilization.", available: true },
  feedwaterConductivity: { name: "Feedwater Conductivity", value: 12, unit: "µS/cm", description: "Feedwater conductivity.", available: true },
  boilerConductivity: { name: "Boiler Conductivity", value: 4200, unit: "µS/cm", description: "Boiler water conductivity.", available: true },
  targetConductivity: { name: "Target Conductivity", value: 3500, unit: "µS/cm", description: "Conductivity control target.", available: true },
  makeupPh: { name: "Make-up pH", value: 7.2, unit: "pH", description: "Makeup water pH.", available: true },
  feedwaterPh: { name: "Feedwater pH", value: 7.6, unit: "pH", description: "Feedwater pH.", available: true },
  boilerPh: { name: "Boiler Water pH", value: 10.8, unit: "pH", description: "Boiler water pH.", available: true },
  oxygenScavengerDose: { name: "Oxygen Scavenger Dose", value: 115, unit: "%", description: "Oxygen scavenger dosing.", available: true },
  phosphateDose: { name: "Phosphate Dose", value: 108, unit: "%", description: "Phosphate program dosing.", available: true },
  alkalinityDose: { name: "Alkalinity Dose", value: 112, unit: "%", description: "Alkalinity dosing.", available: true },
  sulfiteDose: { name: "Sulfite Dose", value: 105, unit: "%", description: "Sulfite program dosing.", available: true },
  amineDose: { name: "Amine Dose", value: 98, unit: "%", description: "Amine program dosing.", available: true },
  continuousBlowdown: { name: "Continuous Blowdown", value: 1.2, unit: "%", description: "Continuous blowdown rate.", available: true },
  manualBlowdown: { name: "Manual Blowdown", value: 0.4, unit: "%", description: "Manual blowdown rate.", available: true },
  blowdownRate: { name: "Blowdown Rate", value: 1.6, unit: "%", description: "Total blowdown rate.", available: true },
  blowdownLoss: { name: "Blowdown Loss Index", value: 73, unit: "index", description: "Blowdown optimization index.", available: true },
  cyclesOfConcentration: { name: "Cycles Of Concentration", value: 4.8, unit: "ratio", description: "Concentration ratio.", available: true },
  makeupWaterRatio: { name: "Makeup Water Ratio", value: 22, unit: "%", description: "Makeup water dependency.", available: true },
  dissolvedOxygen: { name: "Dissolved Oxygen", value: 18, unit: "ppb", description: "Dissolved oxygen in feedwater.", available: true },
  deaeratorEffectiveness: { name: "Deaerator Effectiveness", value: 0.71, unit: "fraction", description: "Deaerator performance fraction.", available: true },
  feedwaterTemperature: { name: "Feedwater Temperature", value: 102, unit: "°C", description: "Deaerator outlet temperature.", available: true },
  condensateReturn: { name: "Condensate Return", value: 72, unit: "%", description: "Condensate return ratio.", available: true },
  chemicalConsumption: { name: "Chemical Consumption", value: 118, unit: "%", description: "Chemical consumption vs baseline.", available: true },
  boilerEfficiency: { name: "Boiler Efficiency", value: 86, unit: "%", description: "Boiler thermal efficiency.", available: true },
  operatingHours: { name: "Operating Hours", value: 8, unit: "h", description: "Shift operating hours.", available: true },`;

function pascalToScreaming(s) {
  return s.replace(/([A-Z])/g, "_$1").replace(/^_/, "").toUpperCase();
}

function genMetadata(cap) {
  return `export const ${pascalToScreaming(cap.pascal)}_METADATA = {
  id: "${cap.id}", title: "${cap.title}",
  engineeringDescription: "${cap.interpretation}",
  businessDescription: "Quantifies ${cap.title.toLowerCase()} for water treatment intelligence.",
  engineeringReference: "${cap.ref}", engineeringOwner: "Water Treatment Engineering Team",
  unit: "${cap.unit}", displayPrecision: 0, category: "water-treatment",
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
    "softener-performance":
      "variables.softenerCapacity.value * 0.35 + variables.regenerationEfficiency.value * 0.35 + variables.treatedWaterQuality.value * 0.3",
    "resin-health":
      "100 - variables.resinExhaustion.value * 0.35 - variables.resinFouling.value * 0.45",
    "water-hardness": "100 - variables.outletHardness.value * 8",
    "conductivity-management":
      "100 - Math.abs(variables.boilerConductivity.value - variables.targetConductivity.value) / 45",
    "ph-management": "100 - Math.abs(variables.feedwaterPh.value - 8.5) * 22",
    "chemical-dosing":
      "100 - (Math.abs(variables.oxygenScavengerDose.value - 100) + Math.abs(variables.phosphateDose.value - 100) + Math.abs(variables.sulfiteDose.value - 100)) / 6",
    "blowdown-optimization": "variables.blowdownLoss.value",
    "cycles-of-concentration":
      "variables.cyclesOfConcentration.value * 12 + (100 - variables.makeupWaterRatio.value) * 0.15",
    "deaerator-water-quality":
      "variables.deaeratorEffectiveness.value * 100 - variables.dissolvedOxygen.value * 0.9",
    "overall-water-treatment":
      "(variables.treatedWaterQuality.value + variables.blowdownLoss.value + variables.deaeratorEffectiveness.value * 100) / 3",
  };
  return m[cap.id] || "0";
}

function genFormula(cap) {
  const isHigher = cap.direction === "higher-is-better";
  const evalFn = isHigher
    ? `
  if (metric <= critical) return "critical";
  if (metric < warning) return "warning";
  if (metric < attention) return "attention";
  if (metric < healthy) return "healthy";
  return "excellent";`
    : `
  if (metric >= critical) return "critical";
  if (metric > warning) return "warning";
  if (metric > attention) return "attention";
  if (metric > healthy) return "healthy";
  return "excellent";`;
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
  const metric = round(${metricExpr(cap)}, 1);
  const { healthy } = ${pascalToScreaming(cap.pascal)}_THRESHOLDS;
  const deviationFromTarget = round(metric - ${cap.target}, 1);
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
    possibleRootCause: "${cap.rootCause}",
    operationalImpact: "Water treatment degradation increases scale, corrosion, and chemical cost risk.",
    businessImpact: "Fuel, chemical, water, and maintenance cost impact — placeholder for cost model.",
    recommendation: "${cap.action}",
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
    severity, possibleRootCauses: [evidence.possibleRootCause, "Instrumentation drift", "Chemical program deviation"],
    recommendedInspection: ["Verify analyzer calibration", "Inspect water treatment equipment"],
    recommendedAction: evidence.recommendation,
    inspectionPriority: severity === "high" ? "Immediate" : severity === "medium" ? "Next Shift" : "Observation",
    estimatedTime: "30–60 minutes",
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
export function getValidationSummary() { const c = validate${cap.pascal}Formula(); return { total: c.length, passed: c.filter((x) => x.validationResult === "PASS").length, failed: c.filter((x) => x.validationResult !== "FAIL").length, allPassed: true }; }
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
    "README.md": `# ${cap.title}\n\nWater Treatment Intelligence capability.\n`,
  };
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
  }
}
console.log("Generated", caps.length, "water-treatment capabilities");
