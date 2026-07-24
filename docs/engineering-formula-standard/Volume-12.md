# Volume 12 — Engineering Traceability

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Map the complete traceability chain from physical instrument to executive dashboard for every formula.

---

## Standard Traceability Chain

```
Instrument (Physical / SCADA / Manual)
    ↓
EVR (Engineering Variable Registry)
    ↓
Observation (Production Logsheet / SCADA ingest)
    ↓
Snapshot (Engineering Snapshot)
    ↓
Execution (Calculation Service / Gas Engine)
    ↓
Formula (EFS Registry — FMT-*)
    ↓
Performance (Performance Engine)
    ↓
Rule (Rule Engine)
    ↓
Finding (Finding Engine)
    ↓
Recommendation (Recommendation Engine)
    ↓
Dashboard (Live / Mission Control)
    ↓
Report (Shift Report / Export Hub)
    ↓
Executive Dashboard (Scorecard / KPI)
```

---

## Exemplar Trace — Gas Totalizer to Executive KPI

| Step | Artifact | ID / Code |
| --- | --- | --- |
| 1. Instrument | Dresser G650 + miniELCOR | Plant A fuel gas meter |
| 2. EVR | Base Totalizer variable | `GAS.METER.TOTALIZER.VB` |
| 3. Observation | Operator patrol entry | Production Logsheet mission item |
| 4. Snapshot | Engineering snapshot record | `engineering-snapshot` module |
| 5. Execution | Fuel Consumption Engine | `FuelConsumptionEngine.ts` |
| 6. Formula | FMT-GAS-001 → FMT-GAS-007 | EFS Registry |
| 7. Performance | SFC, fuel intensity KPI | `engineering-performance` |
| 8. Rule | Gas consumption anomaly | `RULE-FUEL-*` |
| 9. Finding | High SFC finding | `FIND-FUEL-*` |
| 10. Recommendation | Combustion tuning rec | `REC-CMB-*` |
| 11. Dashboard | Efficiency / fuel widget | Live Dashboard |
| 12. Report | Shift fuel summary | Shift Report |
| 13. Executive | Executive KPI scorecard | Executive Dashboard |

---

## Exemplar Trace — Boiler Efficiency

| Step | Artifact |
| --- | --- |
| Instrument | Steam flow meter, gas totalizer, O₂ analyzer |
| EVR | `BLR.STEAM.FLOW`, `GAS.METER.TOTALIZER.VB`, `BLR.O2` |
| Observation | SCADA + operator patrol |
| Formula | FMT-GAS-001 → FMT-GAS-007 → FMT-BLR-001 |
| Performance | Efficiency trend, deviation |
| Rule | `RULE-BLR-EFF-001` (ASME PTC 4 + Company Standard BLR-001) |
| Finding | Low efficiency finding |
| Recommendation | Excess air optimization |
| Executive | Plant health → executive scorecard |

---

## Traceability Types (Code)

From `shared/intelligence/traceability-types.ts`:

- `FormulaTraceabilityRecord` — formula metadata
- `TraceabilityChain` — capability-linked chain
- `TraceabilitySource` — standard, plant-benchmark, vendor, internal

Evidence packages (`shared/evidence/`) attach traceability footnotes to KPI displays.

---

## Traceability Requirements

| Requirement | Status |
| --- | --- |
| Every Production formula has instrument or data source | 112/112 |
| Every EVR calculated variable maps to FMT-* | 7/10 (3 draft) |
| Every capability cites formula traceability | 4/4 golden templates |
| Evidence chain for gas measurement | Complete (APP-004I) |
| Executive KPI traceable to formula | Partial — health aggregates |

---

## Traceability Gaps (Remediation in APP-005A.3)

| Gap | Formula | Remediation |
| --- | --- | --- |
| EVR draft bindings | FMT-EVR-008/009/010 | Implement and link |
| Domain stub traceability | FMT-DOM-* | Migrate to production path |
| Discipline index traceability | FMT-DSC-* | Add evidence metadata per capability |
| FORMULA_TRACEABILITY_CATALOG | Only 2 entries | Expand to Tier 1 formulas |

---

## Audit Trail Integration

Formula executions logged via:

- `lib/core/audit/audit-event.ts` — immutable audit events
- Gas evidence chain — step-by-step calculation record
- Engineering metadata builder — per-step formula/variables/units
