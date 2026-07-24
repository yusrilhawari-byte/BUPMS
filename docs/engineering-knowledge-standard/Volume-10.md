# Volume 10 — Engineering Knowledge Graph

**Standard:** EKS-1.0 · **Export:** [Knowledge-Graph.csv](./Knowledge-Graph.csv)

---

## Primary Knowledge Graph

```
Fuel
  ↓ influences
Combustion
  ↓ produces
Steam
  ↓ supports
Efficiency
  ↓ degrades (inverse)
Fuel Cost
  ↓ impacts
Executive KPI
```

---

## Cross-Domain Relationships (37 documented)

| From | Relationship | To |
| --- | --- | --- |
| EVR Variable | inputs | Formula |
| Formula | supports | Knowledge |
| Knowledge | informs | Rule |
| Rule | triggers | Finding |
| Finding | triggers | Recommendation |
| Recommendation | produces | Business Impact |
| Water Hardness | causes | Scaling |
| Scaling | degrades | Heat Transfer |
| Condensate Return | supports | Feedwater Temperature |
| O₂ | indicates | Excess Air |
| Gas Totalizer | feeds | Gas Usage |
| Gas Usage | feeds | SFC |

---

## Implemented Graphs (Codebase)

| Graph | Nodes | Edges | Path |
| --- | ---: | ---: | --- |
| Reasoning Graph | 20 | 17 | `shared/reasoning-graph/registry.ts` |
| KPI Graph | 24 | 20 | `shared/kpi-graph/engineering-graph.ts` |
| EKS Knowledge Graph | 37 | 37 | `Knowledge-Graph.csv` |

---

## Graph Query Patterns

From `shared/reasoning-graph/`:

- `findUpstream(nodeId)` — root cause direction
- `findDownstream(nodeId)` — impact direction
- `findPath(from, to)` — explainability path
- `findCriticalPath` — highest-impact chain

Full export: [Knowledge-Graph.csv](./Knowledge-Graph.csv)
