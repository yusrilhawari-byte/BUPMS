# Volume 12 — Twin Confidence Model

**Standard:** DTS-1.0 · **Export:** [Twin-Confidence.csv](./Twin-Confidence.csv)

---

## Twin Node Confidence

Each twin node carries confidence based on underlying signal quality:

| Twin Node | Confidence | Primary Source |
| --- | --- | --- |
| DT-GAS-002 (Fuel Consumption) | High | Measured totalizer + calculated |
| DT-BOILER-001 | Medium–High | SCADA + calculated efficiency |
| DT-WATER-001 (Softener) | Medium | Lab + SCADA mix |
| DT-PUMP-001 | Medium | SCADA + virtual vibration |
| DT-PLANT-001 | Medium | Aggregate of children |

---

## Confidence Source Matrix

| Source | Weight | Example |
| --- | --- | --- |
| SCADA | High | Steam pressure, O2 |
| PLC | High | Pump current, run status |
| Operator | High | Gas totalizer patrol |
| Laboratory | High | Hardness |
| Calculated | Medium | Gas usage, SFC |
| Virtual | Low | Draft pressure, economizer ΔT |
| Estimated | Low | Main water meter |

---

## Methodology

```
Twin Node Confidence = weighted MIN(child signal confidences)

If any critical path signal is Virtual → cap node at Medium
If gas totalizer path complete → DT-GAS-* minimum High
If health score uses draft virtual → cap health confidence at Medium
```

Aligns with EKS Volume 11 and EFS Volume 09.

Full export: [Twin-Confidence.csv](./Twin-Confidence.csv)
