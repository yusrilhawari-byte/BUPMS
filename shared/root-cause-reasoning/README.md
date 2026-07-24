# Root Cause Reasoning Engine

Deterministic engineering reasoning module for BUPMS v1.0. Explains **WHY** problems occur — never recalculates discipline formulas or modifies engineering scores.

## Architecture

```
Discipline Intelligence Results (4 disciplines)
        +
Cross Discipline Correlation Result
        +
Engineering Signals / Evidence Packages
        +
Timeline (optional) / Forecast (optional)
        ↓
  normalizeReasoningInput()
        ↓
  ROOT_CAUSE_REASONING_REGISTRY (8 chains)
        ↓
  Activation Evaluators → Hypothesis Engine
        ↓
  Evidence Builder (supporting + contradicting)
        ↓
  Confidence Engine (7 factors)
        ↓
  Verification Builder
        ↓
  Recommendation Mapper (shared/recommendations)
        ↓
  RootCauseReasoningResult
```

## Reasoning Pipeline

1. **Collect Findings** — discipline top findings, degraded capabilities, correlation findings, published signals
2. **Normalize Findings** — `NormalizedReasoningContext`
3. **Load Reasoning Registry** — `ROOT_CAUSE_REASONING_REGISTRY`
4. **Generate Engineering Hypotheses** — one per `possibleCauses[]` entry, auto-ranked
5. **Attach Supporting Evidence** — KPIs, capabilities, signals, correlations, disciplines, trend, forecast
6. **Attach Contradicting Evidence** — healthy capabilities, stable forecast
7. **Rank Root Cause Candidates** — confidence % descending
8. **Calculate Confidence** — 7-factor breakdown
9. **Generate Verification Plan** — inspection, measurement, instrument, acceptance criteria
10. **Generate Recommended Actions** — maps to `EngineeringRecommendation` via `shared/recommendations`
11. **RootCauseReasoningResult**

## Registry

Eight reasoning chains implemented:

| ID | Problem | Possible Causes |
|----|---------|-----------------|
| `fuel-consumption-high` | Fuel Consumption High | Excess Air, Burner Degradation, Tube Scaling, Steam Leakage, Poor Blowdown, Low Heat Transfer |
| `boiler-efficiency-low` | Boiler Efficiency Low | Scale, Poor Combustion, Steam Distribution Loss, High Stack Loss, Improper Blowdown |
| `high-conductivity` | High Conductivity | Low Blowdown, Analyzer Drift, Chemical Imbalance, Poor Cycles Control |
| `high-hardness` | High Hardness | Softener Failure, Resin Exhaustion, Valve Leakage, Bypass Open, Sampling Error |
| `steam-pressure-low` | Steam Pressure Low | Steam Demand Spike, Distribution Restriction, Production Loss, Control Valve, Steam Leak |
| `high-oxygen` | High Oxygen | Poor Deaerator, Air Leakage, Poor Venting, Sampling Error |
| `high-chemical-consumption` | High Chemical Consumption | Water Quality, Overdosing, Controller Failure, Leakage, Chemical Program |
| `low-condensate-return` | Low Condensate Return | Steam Leak, Flash Steam Loss, Drain Open, Production Change, Recovery Failure |

Each registry entry defines: `id`, `title`, `description`, `problemType`, `possibleCauses[]`, `requiredEvidence[]`, `supportingDisciplines[]`, `verificationTemplate`, `recommendationGroup`, `businessImpactCategory`.

## Hypothesis Engine

For each activated problem, every `possibleCause` becomes a hypothesis scored by:

- Degraded capability matches
- Active engineering signals
- Cross-discipline correlation agreement
- Contradicting healthy evidence penalty

Hypotheses are sorted automatically by confidence %.

## Confidence Engine

Seven deterministic factors:

| Factor | Weight |
|--------|--------|
| Evidence completeness | 18% |
| Rule consistency | 20% |
| Historical consistency | 10% |
| Cross-discipline agreement | 18% |
| Signal agreement | 14% |
| Data completeness | 10% |
| Forecast consistency | 10% |

Returns: `very-high` | `high` | `medium` | `low` | `unknown` with full `confidenceBreakdown`.

## Verification Builder

Deterministic verification steps per problem template:

- Inspection Point
- Measurement Required
- Instrument Required
- Acceptance Criteria
- Engineering Notes
- Estimated Duration
- Priority (`immediate` | `high` | `medium` | `low`)
- Safety Notes

## Usage

```typescript
import { runCrossDisciplineCorrelation } from "@/shared/cross-discipline-correlation";
import { runRootCauseReasoning } from "@/shared/root-cause-reasoning";

const correlation = runCrossDisciplineCorrelation({
  combustion, feedwater, steam, waterTreatment, boilerHealth,
});

const reasoning = runRootCauseReasoning({
  combustion, feedwater, steam, waterTreatment,
  crossDisciplineCorrelation: correlation,
  timeline, // optional
});
```

### Query API

```typescript
import {
  runRootCauseReasoning,
  findMostProbableCause,
  findAlternativeCauses,
  findSupportingEvidence,
  findContradictingEvidence,
  findVerificationPlan,
  findRecommendedActions,
  findReasoningTrace,
} from "@/shared/root-cause-reasoning";
```

## Mapping (No New Adapters)

Existing mapping functions support downstream consumers:

- `mapToMissionControlReasoning()` — Mission Control
- `mapToEvidenceDrawer()` — Evidence Drawer
- `mapToHistorian()` — Historian
- `mapToDigitalTwin()` — Digital Twin
- `mapToPlanner()` / `mapToCmms()` — Planner / CMMS
- `mapToReports()` — Reports / PDF Export

## Business Impact

Reuses `shared/business` contracts via `buildReasoningBusinessImpact()` — no duplicated estimation logic.

## Recommendations

Reuses `shared/recommendations` contracts:

- `EngineeringRecommendation`
- `attachBusinessImpactFields()`
- Priority scoring via `engineering-order`

## Readiness Metadata

Every `RootCauseReasoningResult` includes:

- `aiMetadata.formulaTrace`
- `aiMetadata.ruleTrace`
- `aiMetadata.reasoningTrace`
- `aiMetadata.hypothesisTrace`
- `aiMetadata.verificationTrace`
- `aiMetadata.confidenceBreakdown`
- `historianMetadata`
- `digitalTwinMetadata`
- `plannerMetadata`

## Future Integration

### AI

Future AI models **must consume** `RootCauseReasoningResult` and registry traces instead of generating reasoning from raw engineering variables. The `aiMetadata` contract is ready for model grounding.

### CMMS

`plannerMetadata.workOrderCandidates` and `verificationPlan` map directly to work order creation. `mapToCmms()` exposes verification steps and priority.

### Digital Twin

`digitalTwinMetadata.topologyDisciplines` and `correlatedCapabilities` link reasoning to asset topology without new adapters.

### Historian

`historianMetadata` captures equipment, plant, snapshot, and active problem count for time-series replay.

### New Disciplines

Register new reasoning chains in `ROOT_CAUSE_REASONING_REGISTRY` and add an activation evaluator in `ACTIVATION_EVALUATORS`. No engine changes required.

## Constraints

- No discipline module modifications
- No Boiler Health / Timeline / Forecast / Signal Bus redesign
- Registry-driven only — no hardcoded reasoning in engine
- Deterministic only — no AI implementation
- Multi-plant ready via `plantId` / `snapshotId` metadata
