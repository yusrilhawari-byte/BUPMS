# Boiler Efficiency Engineering Capability

**Capability ID:** `boiler-efficiency`  
**Reference Standard:** ASME PTC 4  
**Status:** Golden Template — BUPMS-013A

## Capability Purpose

This is the first complete Engineering Capability in BUPMS and serves as the reference implementation for all future capabilities (Specific Gas Consumption, Feedwater Performance, Excess Air, Stack Temperature, Blowdown, Condensate Return).

It enables Utility Supervisors to:

1. Understand **what happened** (observation)
2. Understand **why it happened** (engineering meaning + possible causes)
3. Assess **engineering impact** (calculation + target comparison)
4. Obtain **structured recommendations** (action + expected improvement)

Without performing manual calculations.

## Folder Structure

```
features/engineering-capabilities/boiler-efficiency/
├── index.ts           # Orchestrator — single entry point
├── metadata.ts        # Capability identity and engineering reference
├── variables.ts       # Engineering input variables only
├── thresholds.ts      # Threshold definitions and status labels
├── formula.ts         # Pure TypeScript calculation
├── validation.ts      # Engineering reference dataset (PASS/FAIL)
├── evidence.ts        # Evidence builder
├── recommendation.ts  # Recommendation builder
└── README.md          # This file
```

## Engineering Flow

```
Simulation Dataset (variables.ts)
        ↓
Formula Calculation (formula.ts)
        ↓
Threshold Evaluation (thresholds.ts via formula.ts)
        ↓
Evidence Builder (evidence.ts)
        ↓
Recommendation Builder (recommendation.ts)
        ↓
Capability Output (index.ts → runBoilerEfficiencyCapability)
        ↓
Evidence Drawer (shared/evidence — UI consumption)
```

## File Responsibilities

| File | Responsibility | Must NOT contain |
| --- | --- | --- |
| `metadata.ts` | Capability ID, title, descriptions, ASME reference, owner | Calculations, thresholds, UI |
| `variables.ts` | Engineering input variables and simulation dataset | Calculations, thresholds |
| `thresholds.ts` | Target, warning, critical, status labels | Calculations, UI values |
| `formula.ts` | Direct-method efficiency calculation and status evaluation | React, formatting, evidence text |
| `validation.ts` | Reference dataset with expected output, tolerance, PASS/FAIL | UI, recommendations |
| `evidence.ts` | Observation, calculation summary, engineering meaning, business impact | Calculations (imports from formula) |
| `recommendation.ts` | Severity, causes, inspection, action, savings placeholder | Calculations, evidence duplication |
| `index.ts` | Pipeline orchestration and public API | Business logic duplication |

## Integration Points

### Boiler Workspace

- `features/boiler-health/data/boiler-health-data.ts` calls `runBoilerEfficiencyCapability()` to replace dummy efficiency KPI and health breakdown values.
- `features/boiler-health/components/boiler-workspace.tsx` opens the Evidence Drawer with capability output when Boiler Efficiency is selected.

### Evidence Drawer

- `shared/evidence/capability-evidence-types.ts` defines the drawer contract.
- `features/engineering-capabilities/boiler-efficiency/map-to-drawer-evidence.ts` maps capability output to drawer format.
- No duplicated evidence logic in UI components.

### Entry Point

```typescript
import { runBoilerEfficiencyCapability } from "@/features/engineering-capabilities/boiler-efficiency";

const result = runBoilerEfficiencyCapability();
// result.calculation.efficiency → 87.2
// result.evidence → full evidence package
// result.recommendation → structured recommendations
```

## Rules

- **NO** engineering calculation inside React components
- **NO** threshold values inside UI
- **NO** duplicated metadata, evidence, or recommendations
- Everything displayed must originate from `runBoilerEfficiencyCapability()`

## Future Expansion

To add a new capability (e.g., Specific Gas Consumption):

1. Copy this folder structure under `features/engineering-capabilities/<capability-id>/`
2. Implement `metadata.ts`, `variables.ts`, `thresholds.ts`, `formula.ts`
3. Add validation reference dataset
4. Implement `evidence.ts` and `recommendation.ts`
5. Export `run<Capability>Capability()` from `index.ts`
6. Add mapper in `shared/evidence/mappers/`
7. Wire workspace integration for the relevant KPI

Each capability remains self-contained. Shared UI (Evidence Drawer, Workspace Framework) consumes capability output via mappers — never inline logic.
