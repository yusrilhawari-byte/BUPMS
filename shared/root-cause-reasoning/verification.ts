/**
 * Deterministic verification plan builder.
 */

import type {
  RootCauseReasoningRule,
  RootCauseHypothesis,
  VerificationStep,
  VerificationPriority,
} from "./types";

type VerificationTemplate = {
  steps: Omit<VerificationStep, "id">[];
};

const VERIFICATION_TEMPLATES: Record<string, VerificationTemplate> = {
  "verify-fuel-consumption": {
    steps: [
      {
        inspectionPoint: "Burner and combustion chamber",
        measurementRequired: "O₂%, CO, stack temperature",
        instrumentRequired: "Combustion analyzer, stack thermometer",
        acceptanceCriteria: "O₂ within combustion curve target; CO < 100 ppm",
        engineeringNotes:
          "Compare specific gas consumption vs steam output over last 24h.",
        estimatedDuration: "45 minutes",
        priority: "high",
        safetyNotes: "Lock out fuel during burner inspection if required.",
      },
      {
        inspectionPoint: "Excess air control system",
        measurementRequired: "FGR rate, damper position, O₂ setpoint",
        instrumentRequired: "DCS historian, combustion analyzer",
        acceptanceCriteria: "Excess air within ±2% of combustion curve",
        engineeringNotes: "Verify FGR damper response and actuator health.",
        estimatedDuration: "30 minutes",
        priority: "medium",
        safetyNotes: "Coordinate with control room before damper tests.",
      },
    ],
  },
  "verify-boiler-efficiency": {
    steps: [
      {
        inspectionPoint: "Boiler waterside — tube inspection port",
        measurementRequired: "Visual scale assessment, TDS sample",
        instrumentRequired: "Conductivity meter, hardness test kit",
        acceptanceCriteria: "No visible scale; hardness < 0.05 ppm",
        engineeringNotes: "Cross-check efficiency loss vs waterside condition.",
        estimatedDuration: "60 minutes",
        priority: "high",
        safetyNotes: "Follow confined space and lockout procedures.",
      },
      {
        inspectionPoint: "Stack and flue gas path",
        measurementRequired: "Stack temperature, flue gas O₂/CO₂",
        instrumentRequired: "Combustion analyzer, IR thermometer",
        acceptanceCriteria: "Stack loss within design envelope",
        engineeringNotes: "Isolate combustion vs distribution losses.",
        estimatedDuration: "40 minutes",
        priority: "medium",
        safetyNotes: "Hot surface PPE required.",
      },
    ],
  },
  "verify-conductivity": {
    steps: [
      {
        inspectionPoint: "Continuous conductivity analyzer",
        measurementRequired: "Conductivity reading vs lab grab sample",
        instrumentRequired: "Calibrated conductivity meter",
        acceptanceCriteria: "Analyzer within ±5% of lab reference",
        engineeringNotes: "Check electrode condition and temperature compensation.",
        estimatedDuration: "30 minutes",
        priority: "high",
        safetyNotes: "Hot sample handling precautions.",
      },
      {
        inspectionPoint: "Blowdown valve and controller",
        measurementRequired: "Blowdown rate, cycles of concentration",
        instrumentRequired: "Flow meter, conductivity meter",
        acceptanceCriteria: "Cycles within program target; blowdown responsive",
        engineeringNotes: "Verify automatic blowdown controller setpoints.",
        estimatedDuration: "45 minutes",
        priority: "medium",
        safetyNotes: "Flash steam hazard at blowdown outlet.",
      },
    ],
  },
  "verify-hardness": {
    steps: [
      {
        inspectionPoint: "Softener outlet and bypass valves",
        measurementRequired: "Outlet hardness, valve position",
        instrumentRequired: "Hardness test kit, valve position indicator",
        acceptanceCriteria: "Outlet hardness < 0.05 ppm; bypass closed",
        engineeringNotes: "Inspect resin bed and regeneration cycle log.",
        estimatedDuration: "45 minutes",
        priority: "high",
        safetyNotes: "Chemical handling for hardness reagents.",
      },
      {
        inspectionPoint: "Resin vessel and brine system",
        measurementRequired: "Resin capacity, regeneration frequency",
        instrumentRequired: "Brine concentration meter, flow totalizer",
        acceptanceCriteria: "Regeneration per program; resin not exhausted",
        engineeringNotes: "Compare resin throughput vs design capacity.",
        estimatedDuration: "60 minutes",
        priority: "medium",
        safetyNotes: "Pressure vessel inspection per site procedure.",
      },
    ],
  },
  "verify-steam-pressure": {
    steps: [
      {
        inspectionPoint: "Steam header and pressure transmitter",
        measurementRequired: "Header pressure vs setpoint",
        instrumentRequired: "Calibrated pressure gauge",
        acceptanceCriteria: "Pressure within ±0.2 bar of setpoint",
        engineeringNotes: "Compare DCS reading with field gauge.",
        estimatedDuration: "20 minutes",
        priority: "immediate",
        safetyNotes: "Hot steam line PPE required.",
      },
      {
        inspectionPoint: "Steam distribution network",
        measurementRequired: "Pressure drop across headers, trap status",
        instrumentRequired: "Ultrasonic leak detector, pressure gauges",
        acceptanceCriteria: "No abnormal pressure drop; traps operational",
        engineeringNotes: "Survey high-consumption users for demand spike.",
        estimatedDuration: "90 minutes",
        priority: "high",
        safetyNotes: "Steam trap inspection — burn hazard.",
      },
    ],
  },
  "verify-oxygen": {
    steps: [
      {
        inspectionPoint: "Deaerator storage section",
        measurementRequired: "Dissolved oxygen, vent rate",
        instrumentRequired: "DO meter, flow indicator",
        acceptanceCriteria: "DO < 7 ppb at deaerator outlet",
        engineeringNotes: "Check spray valve pattern and steam supply.",
        estimatedDuration: "40 minutes",
        priority: "high",
        safetyNotes: "Confined space assessment if internal inspection.",
      },
      {
        inspectionPoint: "Feedwater pump suction and seals",
        measurementRequired: "Suction pressure, seal leakage",
        instrumentRequired: "Vacuum gauge, visual inspection",
        acceptanceCriteria: "No air ingress at suction; seals intact",
        engineeringNotes: "Trace air leakage paths from atmosphere.",
        estimatedDuration: "30 minutes",
        priority: "medium",
        safetyNotes: "Rotating equipment lockout.",
      },
    ],
  },
  "verify-chemical": {
    steps: [
      {
        inspectionPoint: "Chemical dosing pump and controller",
        measurementRequired: "Dosing rate, controller output, tank level",
        instrumentRequired: "Flow meter, controller diagnostics",
        acceptanceCriteria: "Dosing within ±10% of program target",
        engineeringNotes: "Review controller PID and alarm history.",
        estimatedDuration: "35 minutes",
        priority: "medium",
        safetyNotes: "Chemical PPE and spill containment.",
      },
      {
        inspectionPoint: "Chemical storage and transfer lines",
        measurementRequired: "Leak survey, inventory reconciliation",
        instrumentRequired: "Visual inspection, inventory log",
        acceptanceCriteria: "No unexplained consumption variance",
        engineeringNotes: "Compare chemical use vs blowdown and makeup.",
        estimatedDuration: "45 minutes",
        priority: "low",
        safetyNotes: "MSDS review before handling.",
      },
    ],
  },
  "verify-condensate": {
    steps: [
      {
        inspectionPoint: "Condensate return header and flash tank",
        measurementRequired: "Return flow rate, flash steam vent",
        instrumentRequired: "Flow meter, temperature gauge",
        acceptanceCriteria: "Return rate within ±5% of design",
        engineeringNotes: "Check flash tank venting and drain valve status.",
        estimatedDuration: "50 minutes",
        priority: "high",
        safetyNotes: "Hot condensate handling precautions.",
      },
      {
        inspectionPoint: "Steam trap survey — process area",
        measurementRequired: "Trap failure rate, steam loss estimate",
        instrumentRequired: "Ultrasonic trap tester, IR camera",
        acceptanceCriteria: "Failed traps < 5% of surveyed population",
        engineeringNotes: "Prioritize high-pressure trap stations.",
        estimatedDuration: "120 minutes",
        priority: "medium",
        safetyNotes: "Steam trap testing — burn and noise hazard.",
      },
    ],
  },
};

function priorityFromConfidence(confidence: number): VerificationPriority {
  if (confidence >= 85) return "immediate";
  if (confidence >= 70) return "high";
  if (confidence >= 50) return "medium";
  return "low";
}

export function buildVerificationPlan(
  rule: RootCauseReasoningRule,
  topHypothesis: RootCauseHypothesis | null
): VerificationStep[] {
  const template = VERIFICATION_TEMPLATES[rule.verificationTemplate];
  if (!template) return [];

  const priority = topHypothesis
    ? priorityFromConfidence(topHypothesis.confidence)
    : "medium";

  return template.steps.map((step, index) => ({
    ...step,
    id: `verify-${rule.id}-${index}`,
    priority: index === 0 ? priority : step.priority,
    engineeringNotes: topHypothesis
      ? `${step.engineeringNotes} Focus: verify ${topHypothesis.causeLabel}.`
      : step.engineeringNotes,
  }));
}

export function buildVerificationTrace(
  steps: VerificationStep[]
): string[] {
  return steps.map(
    (s) =>
      `[${s.priority}] ${s.inspectionPoint}: ${s.measurementRequired} (${s.estimatedDuration})`
  );
}

export function aggregateVerificationPlans(
  plans: VerificationStep[][]
): VerificationStep[] {
  const seen = new Set<string>();
  const aggregated: VerificationStep[] = [];

  for (const plan of plans) {
    for (const step of plan) {
      const key = `${step.inspectionPoint}-${step.measurementRequired}`;
      if (!seen.has(key)) {
        seen.add(key);
        aggregated.push(step);
      }
    }
  }

  const priorityOrder: VerificationPriority[] = [
    "immediate",
    "high",
    "medium",
    "low",
  ];
  return aggregated.sort(
    (a, b) =>
      priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority)
  );
}

export function estimateTotalDuration(steps: VerificationStep[]): string {
  const totalMinutes = steps.reduce((sum, s) => {
    const match = s.estimatedDuration.match(/(\d+)/);
    return sum + (match ? parseInt(match[1], 10) : 30);
  }, 0);
  if (totalMinutes >= 120) {
    return `${Math.round(totalMinutes / 60)} hours`;
  }
  return `${totalMinutes} minutes`;
}
