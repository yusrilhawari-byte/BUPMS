# Explainable Root Cause Engine

Deterministic explainability layer for BUPMS v1.0. Explains **WHY** an engineering conclusion or root cause was selected — never performs engineering calculations.

## Architecture

```
RootCauseReasoningResult
        +
CrossDisciplineCorrelationResult
        +
BoilerHealthResult
        +
EngineeringRecommendation[]
        +
EngineeringSignal[]
        ↓
  normalizeExplainabilityInput()
        ↓
  EXPLAINABILITY_REGISTRY (6 narrative templates)
        ↓
  Evidence Chain → Matched Rules → Confidence Breakdown
        ↓
  Assumption Trace → Alternative Causes → Narrative
        ↓
  EngineeringExplanation
```

## Explanation Pipeline

1. **Normalize** — unify inputs into `NormalizedExplainabilityContext`
2. **Collect Evidence** — supporting and contradicting evidence chain
3. **Collect Matched Rules** — reasoning + correlation registry rules
4. **Build Confidence Explanation** — 6 weighted factors
5. **Build Assumption Trace** — deterministic assumptions list
6. **Build Alternative Causes** — ranked with rejection reasons
7. **Build Recommendation Explanation** — action rationale
8. **Build Engineering Narrative** — registry-driven narrative paragraphs
9. **EngineeringExplanation**

## Registry

Six explanation templates:

| ID | Type | Purpose |
|----|------|---------|
| `root-cause-selection` | root-cause | Why primary cause was selected |
| `correlation-support` | correlation | Cross-discipline rule support |
| `health-degradation-context` | health-degradation | Boiler health context |
| `recommendation-rationale` | recommendation | Action rationale |
| `alternative-rejection` | root-cause | Why alternatives ranked lower |
| `confidence-assessment` | root-cause | Weighted confidence factors |

## Confidence Breakdown

Six weighted factors displayed in every explanation:

| Factor | Weight | Description |
|--------|--------|-------------|
| Evidence | 22% | Supporting evidence item count |
| Rule Consistency | 20% | Matched reasoning + correlation rules |
| Correlation | 18% | Cross-discipline finding strength |
| Discipline Agreement | 18% | Degraded discipline alignment |
| Historical Availability | 12% | Timeline data presence |
| Missing Information | 10% | Contradicting evidence penalty |

## Rule Trace

Every conclusion references:

- Rule ID
- Registry entry title
- Matched condition
- Supporting signals
- Supporting KPIs
- Supporting capabilities

## Alternative Causes

Ranked alternatives with:

- `causeLabel` — hypothesis name
- `probability` — confidence %
- `rank` — position
- `rejectionReason` — why not primary
- `missingEvidence` — gaps in support
- `isPrimary` — selected cause flag

Example:

```
Primary:   Tube Scaling (81%)
Alternative: Steam Leak (46%) — insufficient steam distribution evidence
Alternative: Burner Fouling (38%) — combustion capability healthy
```

## Usage

```typescript
import { runRootCauseReasoning } from "@/shared/root-cause-reasoning";
import { runCrossDisciplineCorrelation } from "@/shared/cross-discipline-correlation";
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";
import { buildEngineeringExplanation } from "@/shared/explainability";

const correlation = runCrossDisciplineCorrelation({ combustion, feedwater, steam, waterTreatment, boilerHealth });
const reasoning = runRootCauseReasoning({ combustion, feedwater, steam, waterTreatment, crossDisciplineCorrelation: correlation });

const explanation = buildEngineeringExplanation({
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  boilerHealth,
  recommendations: reasoning.recommendedActions,
  signals: boilerHealth.signals,
});
```

### Query API

```typescript
import {
  buildEngineeringExplanation,
  findEvidenceQuery,
  findRuleTraceQuery,
  findAlternativeCausesQuery,
  findConfidenceBreakdownQuery,
} from "@/shared/explainability";
```

## Output Contract

`EngineeringExplanation` includes all required fields:

- `title`, `summary`, `selectedRootCause`
- `confidence`, `confidenceBreakdown`
- `matchedRules[]`, `supportingEvidence[]`, `contradictingEvidence[]`
- `assumptions[]`, `alternativeCauses[]`, `rejectedReasons[]`
- `ruleTrace[]`, `disciplineTrace[]`, `signalTrace[]`
- `businessImpactSummary`, `recommendedAction`, `verificationPlan`
- `relatedKPIs`, `relatedCapabilities`, `relatedDisciplines`
- `historianMetadata`, `digitalTwinMetadata`, `aiMetadata`

## Downstream Mapping

No new adapters — existing mapping functions:

- `mapToMissionControl()` — Mission Control
- `mapToEvidenceDrawer()` — Evidence Drawer
- `mapToReports()` — Reports / PDF Export
- `mapToHistorian()` — Historian
- `mapToDigitalTwin()` — Digital Twin
- `mapToPlanner()` / `mapToCmms()` — Planner / CMMS
- `mapToAiGrounding()` — AI model grounding

## Future AI Integration

Future AI models **must consume** `EngineeringExplanation` and `aiMetadata` instead of generating explanations from raw engineering variables. The `narrativeTrace`, `ruleTrace`, and `assumptions` fields provide full grounding context.

## Constraints

- No discipline module modifications
- No Boiler Health / Timeline / Forecast / Signal Bus / Correlation / Recommendation changes
- No scoring or calculation changes
- Registry-driven narrative templates only
- Deterministic — no AI implementation
- Multi-plant ready via `plantId` / `snapshotId` metadata

## Module Structure

```
shared/explainability/
├── types.ts                  # EngineeringExplanation contract
├── metadata.ts               # Platform readiness flags
├── registry.ts               # 6 narrative templates
├── explanation-builder.ts    # buildEngineeringExplanation() orchestrator
├── evidence-chain.ts         # Supporting/contradicting evidence
├── confidence-breakdown.ts   # 6-factor confidence display
├── rule-trace.ts             # Matched rules + traces
├── alternative-causes.ts     # Ranked alternatives + rejections
├── assumption-trace.ts       # Deterministic assumptions
├── mapping.ts                # Normalize + downstream mapping
├── query.ts                  # Query API
├── index.ts                  # Public exports
└── README.md
```
