# Cross Discipline Correlation Engine

**Sprint:** BACKLOG-012  
**Status:** Foundation — deterministic cross-discipline reasoning only  
**Purpose:** Engineering reasoning layer above all discipline intelligence modules

## Problem

Each BUPMS discipline (Combustion, Feedwater, Steam, Water Treatment) produces independent intelligence. Root causes often span disciplines — e.g. high hardness + high stack loss = heat transfer loss.

This module correlates discipline **outputs only**. It never recalculates engineering formulas or replaces discipline logic.

## Module Structure

```
shared/cross-discipline-correlation/
├── types.ts           # Contracts and result types
├── metadata.ts        # Platform capability flags
├── registry.ts        # 10 correlation rules (single source of truth)
├── relationship.ts    # Priority and strength ordering
├── rule-runner.ts     # Registry-driven rule evaluators
├── mapping.ts         # Normalize discipline results → context
├── correlation.ts     # Finding builder + signal publisher
├── confidence.ts      # 6-factor confidence engine
├── evidence.ts        # Evidence package aggregation
├── business-impact.ts # shared/business impact (no duplicate logic)
├── recommendation.ts  # Executive recommendation builder
├── engine.ts          # runCrossDisciplineCorrelation() orchestrator
├── query.ts           # Query API
├── index.ts           # Public exports
└── README.md
```

## Architecture

```
CombustionIntelligenceResult
FeedwaterIntelligenceResult          mapping.ts
SteamIntelligenceResult         →    NormalizedCrossDisciplineContext
WaterTreatmentIntelligenceResult
BoilerHealthResult
        ↓
registry.ts → CROSS_DISCIPLINE_CORRELATION_REGISTRY
        ↓
rule-runner.ts → RULE_EVALUATORS (by evaluationFunction key)
        ↓
correlation.ts → CrossDisciplineCorrelationFinding[]
        ↓
confidence.ts + business-impact.ts + recommendation.ts
        ↓
CrossDisciplineCorrelationResult
```

**Sits ABOVE disciplines, BELOW executive consumers** (Mission Control, Planner, AI).

## Pipeline

1. Collect discipline results (input only — no re-run of disciplines)
2. Normalize → `NormalizedCrossDisciplineContext`
3. Load correlation registry
4. Evaluate all rules via `RULE_EVALUATORS`
5. Generate root cause candidates (strong findings)
6. Aggregate supporting evidence
7. Calculate confidence (6 factors)
8. Estimate business impact (`shared/business`)
9. Generate executive recommendation
10. Publish cross-discipline signals
11. Return `CrossDisciplineCorrelationResult`

## Correlation Registry (10 Rules)

| ID | Trigger | Root Cause |
| --- | --- | --- |
| heat-transfer-loss | Hardness + Stack Loss | Heat Transfer Loss |
| fuel-waste | Specific Gas High + Steam Production Low | Fuel Waste |
| steam-distribution-problem | Steam Pressure Low + Feedwater Healthy | Steam Distribution |
| tube-scaling | Efficiency Low + Hardness High | Tube Scaling |
| blowdown-optimization-required | Conductivity High + Blowdown Low | Blowdown Optimization |
| poor-deaeration | Oxygen High + Chemical High | Poor Deaeration |
| condensate-recovery-loss | Condensate Low + Makeup High | Condensate Loss |
| water-side-problem | Burner Healthy + Efficiency Low | Water Side |
| combustion-side-problem | Water Healthy + Efficiency Low | Combustion Side |
| combustion-optimization-required | Steam Healthy + Specific Gas High | Combustion Optimization |

## Registry Entry Contract

Each rule contains: `id`, `title`, `description`, `priority`, `requiredDisciplines`, `requiredCapabilities`, `requiredSignals`, `requiredKPIs`, `evaluationFunction`, `businessImpactType`, `recommendationGroup`, `publishedSignalCode`, `rootCauseLabel`, `strength`.

**No hardcoded rules in engine.ts** — all rules live in `registry.ts`, evaluators in `rule-runner.ts`.

## Published Signals

`cross-warning` · `cross-critical` · `cross-root-cause` · `fuel-waste` · `heat-transfer-loss` · `poor-deaeration` · `steam-distribution-loss` · `tube-scaling` · `condensate-loss`

## Query API

```typescript
import {
  runCrossDisciplineCorrelation,
  findRootCause,
  findBusinessCriticalIssues,
  findEvidence,
  findSupportingDisciplines,
  findSupportingKPIs,
  findEngineeringPriority,
} from "@/shared/cross-discipline-correlation";
```

## Confidence Factors

| Factor | Weight |
| --- | --- |
| Evidence completeness | 20% |
| Discipline confidence | 25% |
| Historical consistency | 10% |
| Signal consistency | 15% |
| Rule consistency | 15% |
| Supporting disciplines | 15% |

Returns: Very High · High · Medium · Low · Unknown

## Readiness Contracts

Every result includes:
- `aiMetadata` — formulaTrace, ruleTrace, disciplineTrace, confidenceBreakdown
- `historianMetadata` — equipmentId, snapshotId, matchedRuleCount
- `digitalTwinMetadata` — topologyDisciplines, correlatedCapabilities

## Extension Guide

To add a new discipline (Energy, Emission, Cooling Water):

1. Add discipline result type to `CrossDisciplineCorrelationInput`
2. Extend `normalizeCrossDisciplineInput()` in `mapping.ts`
3. Add rules to `CROSS_DISCIPLINE_CORRELATION_REGISTRY`
4. Add evaluator to `RULE_EVALUATORS` in `rule-runner.ts`

**No engine changes required.**

## Integration Boundaries

| System | Status |
| --- | --- |
| Discipline modules | Read-only consumption |
| Boiler Health | Not modified |
| Mission Control UI | Not modified |
| Signal Bus engine | Not modified — uses `buildEngineeringSignals()` |
| Timeline / Forecast | Not modified |
| Recommendation Engine | Compatible via executive recommendation contract |

## Future AI

- `ruleTrace` + `disciplineTrace` provide labeled reasoning chains
- `rootCauseCandidates` serve as supervised hypothesis labels
- Registry rules extensible without code changes to engine

## Future Historian

- `historianMetadata` links correlation snapshot to time-series
- Cross-reference discipline snapshots at same timestamp for RCA replay

## Usage

```typescript
const result = runCrossDisciplineCorrelation({
  combustion,
  feedwater,
  steam,
  waterTreatment,
  boilerHealth,
});

const rootCauses = findRootCause(result);
const critical = findBusinessCriticalIssues(result);
```

## Versioning

Foundation v1.0.0 — 10 registry rules, 4 disciplines, deterministic evaluators.
