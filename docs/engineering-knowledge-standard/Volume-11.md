# Volume 11 — Knowledge Confidence Model

**Standard:** EKS-1.0 · **Export:** [Knowledge-Confidence.csv](./Knowledge-Confidence.csv)

---

## Confidence Levels

| Level | Criteria |
| --- | --- |
| **High** | Measured + validated + referenced standard |
| **Medium** | Calculated or inspection-based |
| **Low** | Estimated, virtual, or draft |

---

## Confidence Source Types

| Source | Code | Example |
| --- | --- | --- |
| Measured | M | SCADA, totalizer, PLC |
| Calculated | C | FMT-GAS-001 from totalizer |
| Inspection | I | Operator patrol observation |
| Laboratory | L | SFT.HARDNESS shift sample |
| Estimated | E | Design default, correlated proxy |
| Virtual | V | Draft pressure, economizer ΔT |

---

## Confidence Methodology

```
Knowledge Confidence = MIN(
  source type confidence,
  evidence strength,
  formula confidence (if linked),
  recency of validation
)

If Virtual source on critical path → cap at Low
If Laboratory + ASME reference → minimum Medium
If Field Validation (FAT) passed → minimum High for that chain
```

---

## Plant A Confidence Profile

| Knowledge Area | Confidence | Basis |
| --- | --- | --- |
| Gas totalizer chain | High | APP-004I FAT 8/8 |
| Patrol route | High | Implemented + SOP |
| Virtual draft | Low | ASM-007 |
| Discipline indices | Medium | Coverage penalty model |
| Predictions (PRD-*) | Low | Degradation models unvalidated |
| Domain stubs | Low | Not implemented |

Full export: [Knowledge-Confidence.csv](./Knowledge-Confidence.csv)
