/**
 * Generates full capability README documentation for Steam Intelligence.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("features/engineering-disciplines/steam/capabilities");

const CAPABILITIES = [
  { id: "steam-production", purpose: "Steam Production Index (SPI) at design capacity.", formula: "SPI = (steam production / design capacity) × load factor", meaning: "Evaluates steam generation vs boiler load.", variables: "Steam Production, Steam Flow, Boiler Load, Boiler Pressure", thresholds: "Excellent ≥95, Healthy ≥90, Warning ≥85", validation: "Simulation must produce positive SPI.", references: "ASME PTC 6", failures: "Steam side restriction, valve limitation, load imbalance", impact: "Production capacity loss", signals: "steam-production-low, steam-capacity-limit", related: "steam-demand, steam-distribution", extensions: "Historian real-time SPI" },
  { id: "steam-pressure", purpose: "Steam Pressure Stability Index.", formula: "PSI = 100 - pressure deviation coefficient", meaning: "Detects pressure control instability.", variables: "Steam Pressure, Boiler Pressure, Steam Header Pressure", thresholds: "Excellent ≥95, Healthy ≥90", validation: "Positive stability index required.", references: "ASME PTC 6", failures: "Control valve hunting, header restriction", impact: "Process control degradation", signals: "steam-pressure-low", related: "steam-header, steam-distribution", extensions: "Pressure oscillation detection" },
  { id: "steam-temperature", purpose: "Steam Temperature Stability Index.", formula: "TSI = f(steam temperature vs design superheat)", meaning: "Low temperature increases moisture carryover.", variables: "Steam Temperature, Steam Header Temperature", thresholds: "Excellent ≥95, Healthy ≥90", validation: "Positive TSI required.", references: "ASME PTC 6", failures: "Superheat control failure, water carryover", impact: "Energy delivery reduction", signals: "steam-temperature-low, wet-steam-risk", related: "steam-quality", extensions: "Superheat digital twin" },
  { id: "steam-quality", purpose: "Steam Quality Index from dryness fraction.", formula: "SQI = steam dryness fraction × 100", meaning: "Quantifies usable heat content of steam.", variables: "Steam Quality, Steam Dryness Fraction", thresholds: "Excellent ≥98%, Healthy ≥96%", validation: "Quality index > 0.", references: "ASME PTC 6", failures: "Carryover, separator failure", impact: "Erosion and process quality risk", signals: "steam-quality-low, wet-steam-risk", related: "steam-temperature", extensions: "Online dryness measurement" },
  { id: "steam-header", purpose: "Steam Header Performance Index.", formula: "HPI = f(header pressure, header temperature)", meaning: "Header pressure below boiler outlet indicates distribution loss.", variables: "Steam Header Pressure, Steam Header Temperature", thresholds: "Excellent ≥95, Healthy ≥90", validation: "Positive HPI required.", references: "Plant Steam Distribution Standard", failures: "Header leaks, isolation valve issues", impact: "Distribution energy loss", signals: "steam-distribution-loss", related: "steam-distribution, steam-pressure", extensions: "Header network digital twin" },
  { id: "steam-distribution", purpose: "Steam Distribution Index.", formula: "SDI = 100 - (boiler-header pressure drop × factor)", meaning: "Quantifies losses between boiler and plant header.", variables: "Steam Pressure, Steam Header Pressure, Steam Flow", thresholds: "Excellent ≥92, Healthy ≥88", validation: "Positive SDI required.", references: "ISO 50001", failures: "Pipe losses, valve throttling, insulation", impact: "Energy and capacity loss", signals: "steam-distribution-loss", related: "steam-header, steam-pressure", extensions: "Distribution loss mapping" },
  { id: "steam-demand", purpose: "Steam Demand Matching Index.", formula: "DMI = 100 - |demand - production| / production × 100", meaning: "Demand exceeding production indicates capacity limit.", variables: "Steam Demand, Steam Consumption, Steam Production", thresholds: "Excellent ≥95, Healthy ≥90", validation: "Positive DMI required.", references: "Plant Load Matching Benchmark", failures: "Load surge, production restriction", impact: "Process curtailment risk", signals: "steam-demand-high, steam-capacity-limit", related: "steam-production", extensions: "Demand forecasting integration" },
  { id: "flash-tank-performance", purpose: "Flash Tank Recovery Index.", formula: "FTRI = flash steam recovery / theoretical recovery × 100", meaning: "Low recovery wastes condensate energy.", variables: "Flash Tank Pressure, Flash Tank Temperature, Flash Steam Recovery, Condensate Return", thresholds: "Excellent ≥90, Healthy ≥85", validation: "Positive FTRI required.", references: "Energy Recovery Best Practice", failures: "Flash tank fouling, vent loss", impact: "Fuel and energy waste", signals: "flash-tank-performance-low, energy-recovery-loss", related: "steam-distribution", extensions: "Flash steam optimization" },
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
  fs.writeFileSync(path.join(ROOT, cap.id, "README.md"), buildReadme(cap), "utf8");
}
console.log(`Generated ${CAPABILITIES.length} steam capability README files.`);
