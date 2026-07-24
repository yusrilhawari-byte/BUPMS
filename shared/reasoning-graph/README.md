# Engineering Reasoning Graph

Permanent engineering knowledge graph for BUPMS v1.0. Describes complete engineering causality across KPIs, capabilities, findings, recommendations, and business impact.

Does **not** calculate KPIs. Does **not** replace KPI Graph (`shared/kpi-graph`).

## Architecture

```
Engineering KPIs (registry metadata)
        +
Cross Discipline Correlation Result
        +
Root Cause Reasoning Result
        +
Engineering Recommendations
        +
Engineering Signals
        ↓
  Collect Engineering Nodes
        ↓
  Resolve Registry Relationships
        ↓
  Build Graph
        ↓
  Calculate Causal Paths
        ↓
  Critical Path Analysis
        ↓
  EngineeringReasoningGraph
```

## Graph Node Types

| Type | Description |
|------|-------------|
| `kpi` | Registered engineering KPI |
| `capability` | Discipline capability |
| `discipline` | Engineering discipline |
| `finding` | Active finding from reasoning/correlation |
| `recommendation` | Engineering recommendation |
| `business-impact` | Business cost/loss outcome |
| `asset` | Plant asset |
| `signal` | Engineering signal |

## Edge Types

| Type | Description |
|------|-------------|
| `causes` | Direct causal relationship |
| `influences` | Indirect influence |
| `depends-on` | Dependency prerequisite |
| `supports` | Evidence support |
| `contradicts` | Contradicting evidence |
| `produces` | Output generation |
| `consumes` | Resource consumption |
| `improves` | Positive effect |
| `degrades` | Negative effect |

## Registry Chains

### Chain 1: Hardness → Business Loss

```
Water Hardness → Tube Scaling → Heat Transfer Loss → Boiler Efficiency
  → Specific Gas → Fuel Cost → Business Loss
```

### Chain 2: Condensate → Production Cost

```
Condensate Return Low → Feedwater Temperature Low → Economizer Recovery Loss
  → Fuel Increase → CO₂ Increase → Production Cost
```

Registry: `REASONING_GRAPH_REGISTRY_NODES`, `REASONING_GRAPH_REGISTRY_EDGES`, `REASONING_GRAPH_REGISTRY_CHAINS`

## Usage

```typescript
import { runCrossDisciplineCorrelation } from "@/shared/cross-discipline-correlation";
import { runRootCauseReasoning } from "@/shared/root-cause-reasoning";
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";
import { buildEngineeringReasoningGraph } from "@/shared/reasoning-graph";

const correlation = runCrossDisciplineCorrelation({ combustion, feedwater, steam, waterTreatment, boilerHealth });
const reasoning = runRootCauseReasoning({ combustion, feedwater, steam, waterTreatment, crossDisciplineCorrelation: correlation });

const graph = buildEngineeringReasoningGraph({
  rootCauseReasoning: reasoning,
  crossDisciplineCorrelation: correlation,
  recommendations: reasoning.recommendedActions,
  signals: boilerHealth.signals,
});
```

## Query API

```typescript
import {
  buildEngineeringReasoningGraph,
  findUpstream,
  findDownstream,
  findCriticalPath,
  findShortestReasoningPath,
  findBusinessImpactPath,
  findRecommendationPath,
  findAffectedKPIs,
  findAffectedCapabilities,
} from "@/shared/reasoning-graph";

const upstream = findUpstream("kpi-water-hardness", graph);
const critical = findCriticalPath(graph);
const bizPath = findBusinessImpactPath(graph);
const shortest = findShortestReasoningPath("kpi-water-hardness", "business-loss", graph);
```

## Output Contract

`EngineeringReasoningGraph` contains:

- `nodes` / `edges` — full knowledge graph
- `criticalPaths` — strongest causal paths to business impact
- `reasoningChains` — registry-defined chains (active/inactive)
- `affectedAssets` / `affectedKPIs` / `affectedDisciplines`
- `businessImpactPath` — paths terminating at business impact nodes
- `recommendationPath` — finding → recommendation paths
- `confidence` — graph-level confidence score
- `aiMetadata` / `historianMetadata` / `digitalTwinMetadata`

## Ready For

- **AI** — `aiMetadata.chainTrace` and `ruleTrace` for causal grounding
- **Historian** — `historianMetadata` for time-series replay
- **Digital Twin** — `digitalTwinMetadata.topologyDisciplines`
- **Planner** — `recommendationPath` for work order planning
- **Simulation** — traversable causal graph
- **Optimization** — critical path identification
- **Predictive Maintenance** — upstream root cause traversal

## KPI Graph vs Reasoning Graph

| | KPI Graph | Reasoning Graph |
|---|-----------|-----------------|
| Scope | KPI dependencies only | Full engineering causality |
| Node types | KPI only | 8 types |
| Inputs | KPI registry | KPIs + correlation + reasoning + recommendations |
| Purpose | Dependency analysis | Knowledge graph / explainability |

## Constraints

- No discipline, Boiler Health, Timeline, Forecast, Signal Bus modifications
- No KPI Registry or KPI Graph modifications
- No scoring or formula recalculation
- Registry-driven causal chains only
- Deterministic — no AI implementation

## Module Structure

```
shared/reasoning-graph/
├── types.ts
├── metadata.ts
├── registry.ts
├── node.ts
├── edge.ts
├── relationship.ts
├── mapping.ts
├── path-finder.ts
├── critical-path.ts
├── reasoning-graph.ts
├── query.ts
├── index.ts
└── README.md
```
