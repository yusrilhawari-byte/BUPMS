# Volume 08 — Engineering Decision Tree Library

**Standard:** EKS-1.0 · **Export:** [Decision-Tree.csv](./Decision-Tree.csv)

---

## Exemplar Decision Tree — Excess O₂

```
O₂ > 6%?  [KN-DT-O2-HIGH]
  ↓ YES
Stack Temperature High?  [KN-DT-STACK-HIGH]
  ↓ YES
Combustion Loss Confirmed
  ↓
Recommendation: Reduce Air Damper  [KN-DT-REDUCE-DAMPER]
  ↓
Expected Saving: 1.4% fuel
```

| Step | Condition | Action | REC ID |
| --- | --- | --- | --- |
| DT-O2-001 | O₂ > 6% | Check stack temperature | — |
| DT-O2-002 | Stack temp high | Reduce air damper | REC-BURN-TUNE |

---

## Decision Trees by Discipline

| Discipline | Key Decisions | Count |
| --- | --- | ---: |
| Combustion | O₂, stack temp, CO, AFR | 8 |
| Water Treatment | Conductivity, CoC, hardness | 6 |
| Feedwater | FW temp, pump, deaerator | 5 |
| Steam | Pressure, demand match, traps | 4 |
| Fuel/Gas | SFC high, totalizer anomaly | 4 |
| Safety | Low water, flame failure | 3 |

---

## Decision Tree → Rule Integration

Rules in `seed-rules.ts` provide automated triggers; decision trees provide **human operator/engineer** guidance when automation insufficient.

| Rule | Decision Tree |
| --- | --- |
| COMB-XS-AIR | DT-O2-* |
| HT-STACK-HIGH | DT-STACK-* |
| WTR-COC-LOW | DT-COND-* |
| ENG-FUEL-HIGH | DT-GAS-* |
| BLR-EFF-LOW | DT-EFF-* |

Full export: [Decision-Tree.csv](./Decision-Tree.csv) — 25 trees
