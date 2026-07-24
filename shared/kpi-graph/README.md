# Engineering KPI Dependency Graph

**Sprint:** BACKLOG-010  
**Status:** Foundation — metadata and query API only  
**Purpose:** Model causal relationships between engineering KPIs for downstream reasoning engines

## Problem

Engineering KPIs do not exist in isolation. Combustion efficiency affects boiler efficiency, which affects specific gas consumption, which affects fuel cost. Steam pressure influences steam production, which supports plant production capacity.

Downstream consumers need a **centralized, registry-based dependency graph** — not ad-hoc per-discipline logic.

## Module Structure

```
shared/kpi-graph/
├── types.ts              # Node, edge, graph contracts
├── node.ts               # Graph node builders and lookup
├── edge.ts               # Edge builders and neighbor resolution
├── relationship.ts       # Relationship types, strength, direction
├── metadata.ts           # Historian / Digital Twin / AI / report flags
├── graph.ts              # Graph structure and validation
├── mapping.ts            # KPI registry → graph node mapping
├── engineering-graph.ts  # Initial BUPMS engineering graph
├── registry.ts           # Graph registry and lookup
├── query.ts              # Traversal and path query API
├── index.ts              # Public exports
└── README.md
```

## Architecture

```
shared/kpi/ (KPI Registry)
        ↓
mapping.ts → EngineeringKPINode[]
        ↓
engineering-graph.ts → EngineeringRelationship[]
        ↓
registry.ts → KPI_GRAPH_REGISTRY
        ↓
query.ts → Traversal API
        ↓
Future: AI / RCA / Digital Twin / What-if / Recommendations
```

**No calculations.** The graph stores relationships, strength, confidence, and capability metadata only. Live KPI values remain in discipline engines and historian.

## EngineeringKPINode

| Field | Description |
| --- | --- |
| `id` | Graph node identifier |
| `kpiId` | Link to `shared/kpi` registry entry |
| `discipline` | Owning engineering discipline |
| `title` | Display title |
| `description` | Engineering description |
| `importance` | Engineering importance level |
| `businessCritical` | Whether node is a business outcome KPI |
| `category` | KPI category (efficiency, production, economics, etc.) |

Supplemental plant-level nodes (`production-capacity`, `product-quality`) are defined in `mapping.ts` for outcomes not yet in the KPI registry.

## EngineeringRelationship

| Field | Description |
| --- | --- |
| `source` | Source node / KPI id |
| `target` | Target node / KPI id |
| `relationshipType` | CAUSES, INFLUENCES, DEPENDS_ON, etc. |
| `strength` | weak, medium, strong, critical |
| `confidence` | Model confidence 0–100 (metadata) |
| `direction` | forward, bidirectional, reverse |
| `description` | Human-readable causal explanation |
| `metadata` | Platform capability flags |

### Relationship Types

`CAUSES` · `INFLUENCES` · `DEPENDS_ON` · `CORRELATES_WITH` · `IMPROVES` · `DEGRADES` · `SUPPORTS` · `LIMITS`

### Relationship Strength

`weak` → `medium` → `strong` → `critical`

## Initial Engineering Graph

| Source | → | Target | Type |
| --- | --- | --- | --- |
| Boiler Efficiency | → | Specific Gas | INFLUENCES |
| Specific Gas | → | Fuel Cost Impact | CAUSES |
| Combustion Efficiency | → | Boiler Efficiency | IMPROVES |
| Feedwater Temperature | → | Boiler Efficiency | IMPROVES |
| Steam Pressure | → | Steam Production | INFLUENCES |
| Steam Production | → | Production Capacity | SUPPORTS |
| Steam Quality | → | Product Quality | INFLUENCES |
| Condensate Return | → | Water Cost Impact | IMPROVES |
| Stack Loss | → | Boiler Efficiency | DEGRADES |
| Excess Air | → | Combustion Efficiency | INFLUENCES |
| Burner Performance | → | Combustion Efficiency | IMPROVES |

Extended correlational edges: Excess Air → Stack Loss, Burner Performance → Specific Gas.

## Query API

```typescript
import {
  getUpstreamKPIs,
  getDownstreamKPIs,
  findDependencies,
  findAffectedKPIs,
  findRootCandidates,
  findBusinessCriticalPath,
} from "@/shared/kpi-graph";

// What influences specific gas consumption?
getUpstreamKPIs("specific-gas");

// What does excess air affect downstream?
findAffectedKPIs("excess-air");

// Root cause candidates for boiler efficiency degradation
findRootCandidates("boiler-efficiency");

// Business-critical propagation path from combustion efficiency
findBusinessCriticalPath("combustion-efficiency");
```

| Function | Purpose |
| --- | --- |
| `getUpstreamKPIs()` | KPIs that influence the target |
| `getDownstreamKPIs()` | KPIs affected by the source |
| `findDependencies()` | DEPENDS_ON prerequisites |
| `findAffectedKPIs()` | Affected KPIs with propagation paths |
| `findRootCandidates()` | Upstream root cause candidates |
| `findBusinessCriticalPath()` | Paths to business-critical outcomes |

All queries accept optional `GraphQueryOptions`: `maxDepth`, `relationshipTypes`, `minConfidence`, `minStrength`.

## Relationship Metadata

Each edge supports platform capability flags:

| Flag | Purpose |
| --- | --- |
| `historianSupported` | Time-series correlation in historian |
| `digitalTwinSupported` | What-if simulation in digital twin |
| `aiReasoningSupported` | AI root cause and explanation chains |
| `reportSupported` | Engineering and executive reports |

## Future AI

- Traverse upstream from a degraded KPI to rank root cause hypotheses
- Use `confidence` and `strength` as deterministic priors before ML ranking
- Chain relationships into natural-language explanation templates

## Future Digital Twin

- Propagate parameter changes along `IMPROVES` / `DEGRADES` edges
- Simulate excess air reduction → combustion efficiency → boiler efficiency → fuel cost

## Future What-if Simulation

- Apply hypothetical deltas at any node
- Walk downstream paths with `findAffectedKPIs()`
- Rank outcomes by `pathStrength` metadata

## Future Root Cause Analysis

- `findRootCandidates()` returns upstream nodes with no further parents
- Combine with Signal Bus correlation timestamps (future integration)
- Cross-reference recommendation merger explanations

## Integration Boundaries

| System | Status |
| --- | --- |
| `shared/kpi/` | Reads KPI definitions via `mapping.ts` |
| Discipline engines | No changes |
| Boiler Health | No changes |
| Signal Bus | No changes |
| Mission Control UI | No changes |

## Multi-Plant Ready

Graph and edges support optional `applicableEquipment` scope (`boiler`, `plant`, `condensate-system`, etc.) for per-plant graph filtering in future releases.

## Versioning

Initial graph: `bupms-engineering-kpi-graph` v1.0.0 — 15 nodes, 13 edges.

New relationships are added to `engineering-graph.ts` and registered in `registry.ts`. No discipline or UI changes required.
