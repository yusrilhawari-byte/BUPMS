# Engineering Opportunity Engine

**BUPMS-023B** — Single source of truth for proactive engineering opportunity detection across the BUPMS platform. Identifies optimization opportunities, resource savings, and operational excellence candidates from existing engineering outputs.

Does **not** perform engineering calculations, health score calculations, or KPI calculations. Consumes existing outputs only.

## Concept Separation (Permanent)

| Layer | Purpose |
|-------|---------|
| **Recommendation Engine** | Fix Problems |
| **Operational Priority** | Decide What To Do |
| **Engineering Opportunity** | Improve What Is Already Good |

## 1. Folder Structure

```
shared/engineering-opportunity/
├── types.ts                 # Contracts: EngineeringOpportunityResult, OpportunityItem
├── metadata.ts              # Module metadata + platform readiness flags
├── registry.ts              # Weights, merge rules, patterns, owner/window matrix
├── opportunity-score.ts     # Weighted opportunity score calculation
├── opportunity-category.ts  # Category classification and queue splitting
├── business-opportunity.ts  # Business value via shared/business only
├── owner.ts                 # Deterministic owner assignment
├── action-window.ts         # Deterministic execution window assignment
├── mapping.ts               # Input normalization + downstream mapping
├── opportunity-engine.ts    # runEngineeringOpportunity() orchestrator
├── query.ts                 # Query API
├── index.ts                 # Public exports
└── README.md
```

## 2. File Responsibilities

| File | Responsibility |
|------|----------------|
| `types.ts` | `EngineeringOpportunityResult`, `OpportunityItem`, input/output contracts |
| `metadata.ts` | Module identity, AI/Historian/Digital Twin/Planner readiness flags |
| `registry.ts` | **ALL** score weights, merge groups, opportunity patterns, owner/window rules |
| `opportunity-score.ts` | 10-factor weighted score → opportunity status |
| `opportunity-category.ts` | Category classification, queue splitting, crisis filtering |
| `business-opportunity.ts` | Reuses `shared/business` — no duplicated estimation |
| `owner.ts` | Owner assignment from registry matrix |
| `action-window.ts` | Execution window from category + score |
| `mapping.ts` | Normalize inputs; Mission Control + Boiler Workspace mapping |
| `opportunity-engine.ts` | Full pipeline orchestrator (collect, merge, rank, summarize) |
| `query.ts` | Cached query API |
| `index.ts` | Public barrel exports |

## 3. Opportunity Pipeline

```
Normalize Inputs
        ↓
Collect Healthy Assets (discipline scores ≥ 80, stable status)
        ↓
Collect Stable KPIs (health ≥ 65, non-crisis operational status)
        ↓
Collect Existing Recommendations (non-crisis candidates only)
        ↓
Detect Improvement Potential (OPPORTUNITY_PATTERN_REGISTRY)
        ↓
Merge Duplicate Opportunities (OPPORTUNITY_MERGE_REGISTRY)
        ↓
Estimate Business Opportunity (shared/business only)
        ↓
Rank Opportunities (OPPORTUNITY_SCORE_WEIGHTS)
        ↓
Assign Owner (OPPORTUNITY_OWNER_REGISTRY)
        ↓
Assign Execution Window (EXECUTION_WINDOW_REGISTRY)
        ↓
Generate Executive Summary
        ↓
EngineeringOpportunityResult
```

## 4. Opportunity Scoring Flow

Ten weighted factors from `registry.ts` only — no hardcoded weights in engine:

| Factor | Weight |
|--------|--------|
| Potential Saving | 18% |
| Business Value | 18% |
| Engineering Confidence | 12% |
| Execution Difficulty (inverted) | 10% |
| Operational Risk (inverted) | 8% |
| Implementation Cost (inverted) | 8% |
| Payback Potential | 12% |
| Health Stability | 6% |
| Timeline Stability | 4% |
| Forecast Stability | 4% |

Score → Opportunity Status:

| Score | Status |
|-------|--------|
| Queue empty or score < 20 | NONE |
| ≥ 85 | EXCELLENT |
| ≥ 70 | HIGH |
| ≥ 50 | MEDIUM |
| < 50 | LOW |

## 5. Opportunity Categories

| Category ID | Label |
|-------------|-------|
| `fuel-optimization` | Fuel Optimization |
| `steam-optimization` | Steam Optimization |
| `water-optimization` | Water Optimization |
| `chemical-optimization` | Chemical Optimization |
| `combustion-optimization` | Combustion Optimization |
| `feedwater-optimization` | Feedwater Optimization |
| `water-treatment-optimization` | Water Treatment Optimization |
| `reliability-improvement` | Reliability Improvement |
| `availability-improvement` | Availability Improvement |
| `maintenance-optimization` | Maintenance Optimization |
| `capacity-improvement` | Capacity Improvement |
| `efficiency-improvement` | Efficiency Improvement |

## 6. Opportunity Ranking

1. Each candidate receives a weighted `opportunityScore` (0–100).
2. Crisis recommendations (critical severity, immediate execution) are excluded via `isOpportunityCandidate()`.
3. Items already in operational P1/P2 crisis queue with high severity are skipped.
4. Merged items take the maximum score of their group.
5. Final queue sorted descending by `opportunityScore`.
6. Execution windows re-applied after ranking.

## 7. Merge Strategy

Registry-driven merge via `OPPORTUNITY_MERGE_REGISTRY`. Example:

```
Specific Gas Slightly High
        +
Combustion Stable
        +
O₂ Above Target
        ↓
Opportunity: "Optimize Excess Air"
(NOT a Recommendation — no operational problem exists)
```

Merge rules require stability keywords in stable context. Crisis keywords (`critical`, `immediate`, `failure`) block merge in stable mode.

Six merge groups: excess air, condensate recovery, blowdown, feedwater thermal, steam distribution, chemical consumption.

## 8. Owner Matrix

| Owner | Categories / Keywords |
|-------|----------------------|
| Energy Engineer | fuel, combustion, efficiency, burner |
| Water Treatment | blowdown, chemical, conductivity |
| Operator | steam, pressure, header |
| Maintenance | preventive, maintenance, cleaning |
| Reliability Engineer | reliability, scaling, tube |
| Shift Leader | capacity, production, availability |
| Utility Supervisor | condensate, feedwater, economizer (default) |
| Plant Manager | capacity increase, production |

## 9. Mission Control Integration

Use `mapToMissionControl(result)`:

| Field | Source |
|-------|--------|
| Top Opportunity | `topOpportunity.title` |
| Estimated Saving | `topOpportunity.potentialSaving` |
| ROI | `topOpportunity.estimatedROI` |
| Business Value | `estimatedBusinessValue.summary` |
| Owner | `topOpportunity.owner` |
| Execution Window | `topOpportunity.executionWindow` |
| Confidence | `confidence` |
| Opportunity Status | `overallOpportunityStatus` |

## 10. Boiler Workspace Integration

Use `mapToBoilerWorkspace(result)`:

| Output | Content |
|--------|---------|
| Opportunity Cards | Top 8 items with saving, ROI, owner, window, action |
| Optimization Queue | Full queue with scores |
| Opportunity Timeline | Window + item + owner for top 6 |
| Evidence Link | Top opportunity first related evidence |
| Executive Summary | Narrative text |

## 11. Query API

```typescript
import {
  runEngineeringOpportunity,
  getTopOpportunity,
  getOpportunityQueue,
  getFuelOpportunities,
  getWaterOpportunities,
  getSteamOpportunities,
  getMaintenanceOpportunities,
} from "@/shared/engineering-opportunity";

const result = runEngineeringOpportunity({
  boilerHealth,
  operationalPriority,      // optional — filters crisis overlap
  recommendations,
  rootCauseReasoning,       // optional
  crossDisciplineCorrelation, // optional
  timeline,                 // optional
  forecast,                 // optional
  businessImpacts,          // optional
  signals,                  // optional
});

getTopOpportunity(result);
getOpportunityQueue(result);
getFuelOpportunities(result);
```

## 12. Future Extension Guide

1. **New opportunity patterns** — add to `OPPORTUNITY_PATTERN_REGISTRY` in `registry.ts`.
2. **New merge groups** — add to `OPPORTUNITY_MERGE_REGISTRY`.
3. **Scoring adjustments** — modify `OPPORTUNITY_SCORE_WEIGHTS` only.
4. **Owner rules** — extend `OPPORTUNITY_OWNER_REGISTRY`.
5. **Execution windows** — extend `EXECUTION_WINDOW_REGISTRY`.
6. **AI optimization** — consume `aiMetadata.rankingTrace` and `mergeTrace`.
7. **Historian** — persist `historianMetadata` snapshots.
8. **Digital Twin** — bind `digitalTwinMetadata.optimizationDisciplines`.
9. **Planner** — use `plannerMetadata.shutdownCandidates` for shutdown scheduling.

Do **not** add formulas or discipline calculations to this module.

## 13. Success Criteria Verification

| Criterion | Status |
|-----------|--------|
| No discipline modified | ✅ Foundation-only module |
| No Boiler Health changes | ✅ Consumes `BoilerHealthResult` |
| No Timeline/Forecast changes | ✅ Consumes optional timeline/forecast |
| No Operational Priority changes | ✅ Consumes optional `OperationalPriorityResult` |
| Consumes existing outputs only | ✅ No engineering calculations |
| Registry driven | ✅ All weights/rules in `registry.ts` |
| No duplicate business logic | ✅ Uses `shared/business` |
| Mission Control compatible | ✅ `mapToMissionControl()` |
| Boiler Workspace compatible | ✅ `mapToBoilerWorkspace()` |
| AI ready | ✅ `aiMetadata` with traces |
| Historian ready | ✅ `historianMetadata` |
| Digital Twin ready | ✅ `digitalTwinMetadata` |
| Planner ready | ✅ `plannerMetadata` |
| TypeScript clean | ✅ `npx tsc --noEmit` |

## Smoke Test

```bash
npx --yes tsx scripts/smoke-engineering-opportunity.mjs
```

Pipeline: Disciplines → Boiler Health → Timeline → Correlation → Root Cause → Operational Priority → **Engineering Opportunity**.
