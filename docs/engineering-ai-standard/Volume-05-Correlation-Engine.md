# Volume 05 — Correlation Engine

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Correlation Engine Architecture

BUPMS implements correlation at two levels:

| Engine | Path | Rules |
| --- | --- | ---: |
| Capability Correlation | `features/engineering-correlation/correlation-rules.ts` | 6 |
| Cross-Discipline Correlation | `shared/cross-discipline-correlation/registry.ts` | 10 |

Plus confidence, priority, and impact sub-engines in `engineering-correlation/`.

---

## Cross-Variable Reasoning Domains

| Domain | Key Correlations | Example |
| --- | --- | --- |
| **Steam** | Steam load ↔ gas consumption | COR-006: gas up + stable load |
| **Fuel** | SFC ↔ combustion efficiency | COR-005: combustion → SFC |
| **Combustion** | O₂ ↔ stack temperature | COR-009: excess air → stack |
| **Water Treatment** | Hardness ↔ boiler efficiency | COR-007: scaling chain |
| **Safety** | Health score ↔ multiple warnings | UTIL-WARN-MULTI rule |
| **Energy** | EnPI ↔ daily energy KPI | FND-ENG-DEG finding |
| **Reliability** | Blowdown ↔ CoC | COR-010: water cycle |

---

## Capability Correlation Rules (6)

| ID | Signal A | Signal B | Strength | Type | Reason |
| --- | --- | --- | --- | --- | --- |
| COR-001 | boiler-efficiency ↓ | specific-gas ↑ | strong | negative | Fuel loss from efficiency decline |
| COR-002 | boiler-efficiency ↓ | feedwater ↓ | medium | positive | Economizer recovery loss |
| COR-003 | stack-temperature ↑ | boiler-efficiency ↓ | strong | negative | Stack heat loss confirmed |
| COR-004 | combustion ↓ | boiler-efficiency ↓ | strong | negative | Direct combustion impact |
| COR-005 | combustion ↓ | specific-gas ↑ | strong | negative | Combustion → fuel intensity |
| COR-006 | specific-gas ↑ | steam-load stable | medium | negative | Fuel increase independent of load |

---

## Cross-Discipline Examples

### Example 1 — Combustion + Water Treatment

```
High hardness (water-treatment) + declining efficiency (combustion)
  → COR-007 confirms scaling as cross-discipline root cause
  → RCA-HARD-HIGH activated
  → REC-WTR-TREAT recommended
```

### Example 2 — Feedwater + Combustion

```
Low condensate return (feedwater) + rising SFC (combustion)
  → Chain 2 in reasoning graph activated
  → REC-COND-REC recommended
```

### Example 3 — Gas Measurement

```
Gas totalizer (operator) + calculated SFC mismatch
  → DT-GAS-002 decision tree
  → RCA-GAS-MEAS activated
  → REC-AFR-CAL for calibration verification
```

---

## Correlation Output

Cross-discipline correlation produces:

- **findings[]** — correlated degradation signals
- **businessImpact** — estimated cost category
- **confidence** — weighted by signal quality
- **priority** — urgency for action center

Fed into Mission Control pipeline and explainability evidence chain.
