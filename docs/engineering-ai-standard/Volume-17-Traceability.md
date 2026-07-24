# Volume 17 — Traceability

**Standard:** EAS-1.0 · **Export:** [AI_REASONING_COVERAGE.csv](./AI_REASONING_COVERAGE.csv)

---

## Traceability Chain

Every engineering conclusion must trace through the complete chain:

```
Requirement
  ↓
Formula (EFS — FMT-*)
  ↓
Knowledge (EKS — KN-*)
  ↓
Evidence (EVC-*)
  ↓
Recommendation (REC-*)
  ↓
Executive KPI
```

No link in this chain may be broken for production reasoning objects.

---

## Exemplar Trace — Fuel Cost High

| Layer | ID | Detail |
| --- | --- | --- |
| Requirement | ISO 50001 EnPI monitoring | Energy performance obligation |
| Observation | GAS.METER.TOTALIZER.VB | Operator patrol checkpoint 9 |
| Formula | FMT-GAS-001 | Specific fuel consumption |
| Formula | FMT-GAS-003 | Fuel cost calculation |
| Knowledge | KN-KB-PA-GAS-001 | Plant A gas totalizer philosophy |
| Knowledge | KN-KB-ENG-001 | Fuel consumption analysis |
| Evidence | EVC-001, EVC-016–018 | Gas evidence chain (complete) |
| Rule | ENG-FUEL-HIGH | Fuel consumption rule |
| Finding | FND-FUEL-HIGH | High fuel consumption finding |
| Recommendation | REC-COMB-OPT | Combustion optimization |
| Decision | DEC-FUEL-SAVE | Fuel saving initiative |
| Executive KPI | ENT-KPI-001 | Fuel cost impact |
| Twin Node | DT-GAS-002 | Fuel consumption twin |
| Dashboard | executive-dashboard | Fuel cost widget |

---

## Exemplar Trace — Water Hardness → Business Loss

| Layer | ID |
| --- | --- |
| Observation | SFT.HARDNESS (lab) |
| Formula | FMT-DSC-FWD-005 |
| Knowledge | KN-KB-WTR-002 |
| Evidence | EVC-004 |
| Reasoning Graph | chain-hardness-business-loss |
| Root Cause | RCA-HARD-HIGH |
| Correlation | COR-007 |
| Finding | FND-POOR-WTR |
| Recommendation | REC-WTR-TREAT |
| Prediction | PRD-WTR-SCALE |
| Risk | RISK-001 |
| Executive KPI | Business loss (fuel cost increase) |

---

## Cross-Standard Traceability

| Standard | Objects | Trace Role |
| --- | ---: | --- |
| EFS-1.0 | 138 formulas | Calculation inputs/outputs |
| EKS-1.0 | 587 knowledge | Context and rules |
| DTS-1.0 | 28 twin nodes | Equipment/signal binding |
| EAS-1.0 | 97 reasoning objects | Decision chain |

Coverage verification: [AI_REASONING_COVERAGE.csv](./AI_REASONING_COVERAGE.csv) — 22 domains at 100%.

---

## Broken Trace Handling

If any trace link is missing:

1. Confidence reduced per CONF-020 (−25%)
2. Explanation must state which link is missing
3. Executive KPI marked as provisional or Unknown
4. Reconciliation item logged (EAS-REC-*)

Current reconciliation: EAS-REC-001 (KB-* vs KN-* prefix in runtime seeds).
