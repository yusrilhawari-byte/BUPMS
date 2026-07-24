# Volume 06 — Formula Output Matrix

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Export:** [Formula-Output-Matrix.csv](./Formula-Output-Matrix.csv)

---

## Purpose

Document where every formula output is consumed across the BUPMS engineering pipeline.

---

## Standard Consumer Pipeline

```
Formula Output
    ↓
Performance Engine (engineering-performance)
    ↓
Rule Engine (engineering-rule)
    ↓
Finding Engine (engineering-finding)
    ↓
Recommendation Engine (engineering-recommendation)
    ↓
Decision Engine (engineering-decision)
    ↓
Dashboard / Shift Report / Executive Dashboard
```

---

## Key Output Consumption Maps

### FMT-BLR-001 — Boiler Efficiency

| Consumer | Usage |
| --- | --- |
| Performance Engine | KPI deviation and trend |
| Rule Engine | RULE-BLR-EFF-001 threshold evaluation |
| Finding Engine | Low efficiency findings |
| Recommendation Engine | Combustion tuning recommendations |
| Optimization Engine | Load optimization candidates |
| Live Dashboard | Efficiency widget |
| Shift Report | Shift efficiency summary |
| Executive Dashboard | Executive KPI scorecard |

### FMT-GAS-001 through FMT-GAS-010 — Gas Chain

| Consumer | Usage |
| --- | --- |
| Production Logsheet | Auto-calculation on totalizer submit |
| EVR Derived Variables | BLR.CALC.* bindings |
| Performance Engine | SFC and fuel intensity KPIs |
| Rule Engine | Gas consumption anomaly rules |
| Engineering Snapshot | Evidence chain attachment |
| Shift Report | Fuel consumption section |

### FMT-WTR-001 — Cycles of Concentration

| Consumer | Usage |
| --- | --- |
| Discipline Water Treatment | FMT-DSC-WTR-004 input |
| Rule Engine | Blowdown control rules |
| Recommendation Engine | Blowdown optimization recs |
| Mission Control | Water treatment health widget |

### FMT-HLT-001 — Boiler Health Overall Score

| Consumer | Usage |
| --- | --- |
| Mission Control | Plant health widget |
| Executive Dashboard | Executive health scorecard |
| Fleet Intelligence | Multi-boiler aggregation |
| Action Center | Priority queue input |

### FMT-DSC-* — Discipline Indices

| Consumer | Usage |
| --- | --- |
| Discipline Scoring | FMT-DSC-SCR-* aggregation |
| Boiler Health | Weighted discipline contribution |
| Situation Awareness | Operational snapshot |
| Risk Radar | Emerging risk signals |

---

## Output Type Classification

| Output Type | Examples | Primary Consumers |
| --- | --- | --- |
| Scalar KPI | Efficiency %, CoC, SFC | Dashboard, Reports |
| Index Score | FMT-DSC-* (0–100) | Health, Discipline |
| Status/Rating | EXCELLENT/GOOD/WARNING/CRITICAL | Rules, Findings |
| Evidence Chain | Gas pipeline steps | Snapshot, Audit |
| Cost/Economic | Fuel cost, steam cost | Executive, ROI |

---

## Non-Consumer Outputs

Formula outputs must **not** be consumed by:

- UI components directly (must via Performance/Rule layers)
- Unregistered ad-hoc calculations in hooks
- Duplicate formula implementations outside registry

---

## Full Output Matrix

138 formulas × consumer mapping: [Formula-Output-Matrix.csv](./Formula-Output-Matrix.csv)
