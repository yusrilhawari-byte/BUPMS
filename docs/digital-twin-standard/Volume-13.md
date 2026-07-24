# Volume 13 — Plant Relationship Matrix

**Standard:** DTS-1.0 · **Export:** [Twin-Coverage.csv](./Twin-Coverage.csv)

---

## Traceability Chain (100% Target)

```
Equipment
  ↓
Variable (EVR)
  ↓
Formula (EFS)
  ↓
Knowledge (EKS)
  ↓
Twin Node (DTS)
  ↓
Dashboard
  ↓
Report
  ↓
Business KPI
```

---

## Coverage Summary

| Layer | Items | Mapped | Coverage |
| --- | ---: | ---: | ---: |
| Equipment | 14 | 14 | **100%** |
| EVR Signals | 59 | 59 | **100%** |
| Twin Nodes | 28 | 28 | **100%** |
| Process Flow | 12 stages | 12 | **100%** |
| Virtual Instruments | 12 | 12 | **100%** |
| Failure Chains | 10 major | 10 | **100%** |
| Patrol Checkpoints | 9 | 9 | **100%** |
| Dependencies | 15 primary | 15 | **100%** |

---

## Exemplar Trace — BLR-001

| Layer | ID |
| --- | --- |
| Equipment | eq-boiler-001 / BLR-001 |
| Variable | BLR-001.STEAM.PRESS, BLR-001.O2 |
| Formula | FMT-BLR-001, FMT-DSC-CMB-007 |
| Knowledge | KN-KB-CMB-001, KN-VAR-* |
| Twin | DT-BOILER-001 |
| Dashboard | live-dashboard plant health |
| Report | shift-report |
| Executive | executive-kpi-widget |

---

## Workflow Coverage

| Workflow | Twin / Context Binding |
| --- | --- |
| Operator patrol | Route → checkpoint → equipment twin |
| Supervisor review | Shift report → plant state |
| Knowledge lookup | EKS → equipment context |
| Engineering approval | Observation → snapshot → twin |
| Dashboard | Plant state → twin health |
| System validation | Registry catalog → twin templates |

Full export: [Twin-Coverage.csv](./Twin-Coverage.csv)
