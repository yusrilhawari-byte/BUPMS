/**
 * Generates full capability README documentation for Feedwater Intelligence.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("features/engineering-disciplines/feedwater/capabilities");

const CAPABILITIES = [
  {
    id: "feedwater-performance",
    purpose: "Composite Feedwater Performance Index (FPI) across thermal, hydraulic, and recovery subsystems.",
    formula: "FPI = weighted(thermal × 0.30 + condensate recovery × 0.35 + economizer effectiveness × 0.35)",
    meaning: "Single index representing overall feedwater path health from makeup to boiler entry.",
    variables: "Feedwater Temperature, Condensate Return Flow, Steam Production, Economizer Effectiveness",
    thresholds: "Excellent ≥90, Healthy ≥80, Attention ≥70, Warning ≥60, Critical <60",
    validation: "Simulation input must produce positive performance index.",
    references: "ASME PTC 4 · ISO 50001",
    failures: "Low economizer recovery, condensate loss, pump delivery degradation",
    impact: "Fuel and water cost increase, boiler thermal stress",
    signals: "feedwater-flow-low, feedwater-healthy, feedwater-warning",
    related: "feedwater-temperature, economizer-performance, condensate-return",
    extensions: "Historian integration, real-time FPI trending",
  },
  {
    id: "feedwater-pump",
    purpose: "Feedwater Pump Performance Index (PPI) for hydraulic delivery reliability.",
    formula: "PPI = f(frequency, current, differential pressure)",
    meaning: "Evaluates pump hydraulic efficiency and delivery capacity to the boiler.",
    variables: "Pump Current, Pump Frequency, Pump RPM, Pump Differential Pressure, Pump Discharge Pressure",
    thresholds: "Excellent ≥90, Healthy ≥84, Attention ≥78, Warning ≥70, Critical <70",
    validation: "Simulation input must produce positive pump performance index.",
    references: "HI 14.6 · ASME Section VIII",
    failures: "Pump fouling, cavitation, impeller wear, VFD instability",
    impact: "Feedwater delivery risk, boiler trip on low flow",
    signals: "pump-performance-low, pump-overload, feedwater-instability",
    related: "feedwater-pressure, feedwater-performance",
    extensions: "Pump curve digital twin overlay",
  },
  {
    id: "deaerator-performance",
    purpose: "Deaerator Performance Index for oxygen removal and feedwater conditioning.",
    formula: "DPI = f(deaerator temperature, pressure, tank level)",
    meaning: "Confirms adequate deaeration before feedwater enters economizer.",
    variables: "Deaerator Temperature, Deaerator Pressure, Feedwater Tank Level",
    thresholds: "Excellent ≥92, Healthy ≥88, Attention ≥82, Warning ≥75, Critical <75",
    validation: "Simulation input must produce positive deaerator index.",
    references: "ASME Section VIII · EPRI Deaerator Guidelines",
    failures: "Spray valve fouling, steam supply loss, level control failure",
    impact: "Oxygen corrosion, boiler water chemistry degradation",
    signals: "deaerator-performance-low, feedwater-conditioning-risk",
    related: "feedwater-temperature, makeup-water-ratio",
    extensions: "Dissolved oxygen sensor integration",
  },
  {
    id: "economizer-performance",
    purpose: "Economizer Performance Index for flue gas heat recovery.",
    formula: "EPI = economizer effectiveness × thermal contribution factor",
    meaning: "Quantifies heat recovery from flue gas to feedwater.",
    variables: "Economizer Inlet/Outlet Temperature, Economizer Effectiveness, Feedwater Temperature",
    thresholds: "Excellent ≥90, Healthy ≥85, Attention ≥80, Warning ≥75, Critical <75",
    validation: "Simulation input must produce positive economizer index.",
    references: "ASME PTC 4 · Economizer Design Standards",
    failures: "Tube fouling, gas bypass, low flue gas temperature differential",
    impact: "Fuel waste, increased stack loss",
    signals: "economizer-performance-low, heat-recovery-loss",
    related: "feedwater-temperature, feedwater-performance",
    extensions: "Stack loss cross-correlation",
  },
  {
    id: "feedwater-temperature",
    purpose: "Feedwater Thermal Index (FTI) at economizer outlet.",
    formula: "FTI = economizer outlet feedwater temperature vs 110°C target",
    meaning: "Feedwater temperature below target increases boiler fuel demand per ton steam.",
    variables: "Feedwater Temperature, Economizer Outlet Temperature, Feedwater Flow",
    thresholds: "Excellent ≥110°C, Healthy ≥105°C, Attention ≥102°C, Warning <102°C, Critical <98°C",
    validation: "Simulation input must produce temperature > 0.",
    references: "ASME PTC 4 · Economizer Outlet",
    failures: "Economizer fouling, low condensate return temperature, bypass flow",
    impact: "Increased specific gas consumption per ton steam",
    signals: "feedwater-temperature-low, heat-recovery-loss",
    related: "economizer-performance, condensate-return",
    extensions: "Combustion cross-discipline fuel waste correlation",
  },
  {
    id: "feedwater-pressure",
    purpose: "Pressure Stability Index for feedwater header and pump discharge.",
    formula: "PSI = f(feedwater pressure stability, pump discharge pressure)",
    meaning: "Detects hydraulic instability and delivery pressure degradation.",
    variables: "Feedwater Pressure, Pump Discharge Pressure, Pump Differential Pressure",
    thresholds: "Excellent ≥90, Healthy ≥85, Attention ≥78, Warning ≥70, Critical <70",
    validation: "Simulation input must produce positive stability index.",
    references: "HI 14.6 · Hydraulic Stability Guidelines",
    failures: "Control valve hunting, pump cavitation, header restriction",
    impact: "Boiler feedwater flow instability, level control issues",
    signals: "feedwater-pressure-low, feedwater-instability",
    related: "feedwater-pump, feedwater-performance",
    extensions: "Real-time pressure oscillation detection",
  },
  {
    id: "condensate-return",
    purpose: "Condensate Recovery Ratio (CRR) for steam system closure.",
    formula: "CRR = (condensate return flow / steam production) × 100",
    meaning: "Low condensate return increases makeup water and fuel demand.",
    variables: "Condensate Return Flow, Condensate Return Temperature, Steam Production, Makeup Water Flow",
    thresholds: "Excellent ≥90%, Healthy ≥85%, Attention ≥80%, Warning ≥75%, Critical <75%",
    validation: "Simulation input must produce positive recovery ratio.",
    references: "ISO 50001 · Steam System Best Practices",
    failures: "Steam trap failure, condensate line blockage, flash loss",
    impact: "Steam loss, increased makeup water and chemical treatment",
    signals: "condensate-return-low, steam-loss-risk, makeup-water-high",
    related: "makeup-water-ratio, feedwater-temperature",
    extensions: "Steam trap health integration",
  },
  {
    id: "makeup-water-ratio",
    purpose: "Makeup Water Dependency ratio for system water balance.",
    formula: "MWR = (makeup water flow / feedwater flow) × 100",
    meaning: "High makeup ratio indicates condensate loss or steam system leakage.",
    variables: "Makeup Water Flow, Feedwater Flow, Condensate Return Flow, Steam Production",
    thresholds: "Excellent ≤10%, Healthy ≤15%, Attention ≤18%, Warning ≤22%, Critical >22%",
    validation: "Simulation input must produce non-negative makeup ratio.",
    references: "ISO 50001 · Water Balance Standards",
    failures: "Condensate system leaks, blowdown excess, steam trap failures",
    impact: "Water and chemical cost increase, energy waste",
    signals: "makeup-water-high, steam-loss-risk",
    related: "condensate-return, feedwater-performance",
    extensions: "Water treatment chemical dosing correlation",
  },
];

function buildReadme(cap) {
  return `# ${cap.id.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}

## Purpose

${cap.purpose}

## Engineering Formula

\`\`\`
${cap.formula}
\`\`\`

## Engineering Meaning

${cap.meaning}

## Variables

${cap.variables}

## Thresholds

${cap.thresholds}

## Validation Rules

${cap.validation}

## Engineering References

${cap.references}

## Common Failure Modes

${cap.failures}

## Business Impact

${cap.impact}

## Related Signals

${cap.signals}

## Related Capabilities

${cap.related}

## Future Extensions

${cap.extensions}
`;
}

for (const cap of CAPABILITIES) {
  const dir = path.join(ROOT, cap.id);
  fs.writeFileSync(path.join(dir, "README.md"), buildReadme(cap), "utf8");
}

console.log(`Generated ${CAPABILITIES.length} feedwater capability README files.`);
